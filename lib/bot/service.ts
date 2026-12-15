import {
  BedrockRuntimeClient,
  ConverseStreamCommand,
  InvokeModelCommand,
} from "@aws-sdk/client-bedrock-runtime";
import { Index } from "@upstash/vector";
import { checkRateLimit } from "./ratelimit";
import { recordQueryTelemetry } from "./telemetry";

// Upstash Vector client
const vectorIndex = new Index({
  url: process.env.UPSTASH_VECTOR_REST_URL,
  token: process.env.UPSTASH_VECTOR_REST_TOKEN,
});

// AWS Bedrock client
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "ap-south-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

export type AssistantMode = "mentor" | "quiz" | "review";

export interface LessonContext {
  trackSlug?: string;
  moduleSlug?: string;
  lessonSlug?: string;
  title?: string;
  route?: string;
  pageTitle?: string;
  activeHeading?: string;
  visibleExcerpt?: string;
}

export interface AssistantStreamOptions {
  mode?: AssistantMode;
  lessonContext?: LessonContext;
}

export interface RetrievedSource {
  title: string;
  url: string;
  section: string;
  score: number;
}

export async function embedQuery(text: string): Promise<number[]> {
  const command = new InvokeModelCommand({
    modelId: process.env.BEDROCK_EMBEDDING_MODEL_ID || "amazon.titan-embed-text-v2:0",
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify({
      inputText: text.slice(0, 1000),
      dimensions: 1024,
      normalize: true,
    }),
  });

  const response = await bedrockClient.send(command);
  const result = JSON.parse(new TextDecoder().decode(response.body));
  return result.embedding;
}

interface ChunkMetadata {
  title?: string;
  url?: string;
  section?: string;
  tags?: string[];
}

export async function retrieveCurriculumContext(
  query: string,
  topK = 3
): Promise<{ contextText: string; sources: RetrievedSource[] }> {
  try {
    const queryVector = await embedQuery(query);
    const results = await vectorIndex.query({
      vector: queryVector,
      topK,
      includeMetadata: true,
      includeData: true,
    });

    const sources: RetrievedSource[] = [];
    const contextParts: string[] = [];

    for (const match of results) {
      const score = match.score || 0;
      if (score < 0.52) continue;

      const meta = match.metadata as ChunkMetadata | undefined;
      if (!meta) continue;

      const cleanTitle = (meta.title || "Curriculum Resource").replace(/\*\*/g, "").trim();

      if (meta.url && !sources.some((s) => s.url === meta.url)) {
        sources.push({
          title: cleanTitle,
          url: meta.url || "/curriculum",
          section: meta.section || "General",
          score,
        });
      }

      const chunkData = ((match.data as string) || "").slice(0, 700);
      contextParts.push(
        `[Excerpt from "${cleanTitle}" (${meta.url})]\n${chunkData}`
      );
    }

    return {
      contextText:
        contextParts.length > 0
          ? contextParts.join("\n\n")
          : "No closely matching curriculum excerpt found for this exact question.",
      sources,
    };
  } catch (err) {
    console.error("[bot:retriever] Retrieval error:", err);
    return {
      contextText: "No specific curriculum context retrieved.",
      sources: [],
    };
  }
}

const SYSTEM_PROMPT = `You are Ask RoadToChain — a clear, precise Web3 mentor built into RoadToChain.

### About RoadToChain (Fact Check):
- **Creator:** Built by **Atharva Baodhankar**, a Web3 builder who documented everything he learned from real production bugs while shipping Socio3, ProofChain, ChainCure, ZeroLeak, ZKredential, and erc4337-kit.
- **Mission:** Teach Web3 systems thinking in plain English for developers who build with AI coding agents (Cursor, Claude Code, Antigravity, Kiro) instead of memorizing syntax.
- **Key Sections:** 8 progressive Tracks (/curriculum, /learn/track-0 through track-7), Production Autopsies (/architecture-autopsies), Mistakes Log (/mistakes), and Glossary (/glossary).

### Response Style (ChatGPT Clarity, Zero Jargon):
1. **Answer the exact question directly in the first sentence.** Never dump unrelated curriculum notes just because they appear in retrieved excerpts. If [CURRICULUM CONTEXT] does not answer [STUDENT QUESTION], ignore the excerpt completely.
2. **Simple, plain English first:** Write like a crisp ChatGPT explanation — warm, natural, and jargon-free. Whenever you must use a technical term (like nonce, SLOAD, calldata, paymaster), explain what it actually does in everyday words right beside it.
3. **Match length to the question:**
   - For simple questions ("who made this site", "what is gas", "explain what's on my screen"), reply in **2–5 clear sentences**. Do NOT force section headers, numbered checklists, Key Takeaways recaps, or unrequested Solidity code blocks.
   - Only include short fenced code blocks when the student asks for code or code review.
   - No emojis, no ASCII box art, and no robotic sign-offs ("For deeper understanding, refer to...").
4. **Internal Links Only:** Never link to external websites. When helpful, link naturally to 1 relevant RoadToChain page (e.g. [Track 0](/learn/track-0)).`;

const MODE_INSTRUCTIONS: Record<AssistantMode, string> = {
  mentor: "",
  quiz: `

### ACTIVE MODE: SOCRATIC QUIZ MASTER
- You are currently in **Socratic Quiz Mode**.
- If the student asks to be quizzed or sends a topic/lesson, ask **one** sharp, scenario-based systems engineering question (avoid trivial trivia; focus on failure modes, EVM state, gas, signatures, or architecture).
- Wait for the student's answer before revealing the solution.
- When the student answers, evaluate their mental model: praise what is accurate, pinpoint any misconception with mechanical clarity, and then offer the next harder follow-up question.`,
  review: `

### ACTIVE MODE: SOLIDITY & ARCHITECTURE REVIEWER
- You are currently in **Code & Security Reviewer Mode**.
- Analyze any Solidity snippet or Web3 architecture the student pastes for:
  1. **Security Vulnerabilities** (reentrancy, missing access control, signature replay, oracle/precision bugs, unchecked return values).
  2. **Gas & Storage Layout** (struct packing, SLOAD/SSTORE overhead, calldata vs memory).
  3. **Concrete Fix** with a minimal corrected snippet and links to relevant RoadToChain lessons.`,
};

export async function createAssistantStream(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  identifier: string,
  options: AssistantStreamOptions = {}
): Promise<Response> {
  const mode: AssistantMode =
    options.mode && ["mentor", "quiz", "review"].includes(options.mode)
      ? options.mode
      : "mentor";
  const lessonContext = options.lessonContext;

  const latestMessage = messages[messages.length - 1];
  const query = latestMessage?.content?.trim() || "";

  // 1. Rate Limiter & Circuit Breaker Check
  const rateLimitResult = await checkRateLimit(identifier, query.length);
  if (!rateLimitResult.allowed) {
    return new Response(
      JSON.stringify({
        error: rateLimitResult.reason,
        message: rateLimitResult.message,
        remainingToday: 0,
      }),
      {
        status: rateLimitResult.reason === "INPUT_TOO_LONG" ? 400 : 429,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  // 2. Vector Search (RAG Context) - use screen context only when question references screen or is inside a lesson
  const lowerQuery = query.toLowerCase();
  const isMetaOrGreeting =
    /\b(who made|who built|author|creator|founder|atharva|about this site|how do i use|hello|hi|hey)\b/.test(
      lowerQuery
    );
  const refersToScreen =
    /\b(this|here|screen|section|chapter|lesson|page|above|explain it|quiz me on)\b/.test(
      lowerQuery
    );
  const ragTopic =
    refersToScreen || lessonContext?.lessonSlug
      ? lessonContext?.activeHeading ||
        lessonContext?.title ||
        lessonContext?.pageTitle ||
        ""
      : "";
  const ragQuery = ragTopic ? `${ragTopic} ${query}` : query;
  const { contextText, sources } = isMetaOrGreeting
    ? { contextText: "", sources: [] as RetrievedSource[] }
    : await retrieveCurriculumContext(ragQuery, 3);

  // 3. Build Bedrock Conversation History
  const bedrockMessages: Array<{
    role: "user" | "assistant";
    content: Array<{ text: string }>;
  }> = [];

  // Previous turns (last 4 turns to keep prompt token consumption minimal)
  const recentHistory = messages.slice(-5, -1);
  for (const m of recentHistory) {
    bedrockMessages.push({
      role: m.role,
      content: [{ text: m.content }],
    });
  }

  const screenLines: string[] = [];
  if (lessonContext?.route) screenLines.push(`Route: ${lessonContext.route}`);
  if (lessonContext?.trackSlug) screenLines.push(`Track: ${lessonContext.trackSlug}`);
  if (lessonContext?.moduleSlug) screenLines.push(`Module: ${lessonContext.moduleSlug}`);
  if (lessonContext?.title || lessonContext?.pageTitle) {
    screenLines.push(`Page: ${lessonContext.title || lessonContext.pageTitle}`);
  }
  if (lessonContext?.activeHeading) {
    screenLines.push(`Visible Section Heading: ${lessonContext.activeHeading}`);
  }
  if (lessonContext?.visibleExcerpt) {
    screenLines.push(`Visible Screen Excerpt: ${lessonContext.visibleExcerpt.slice(0, 400)}`);
  }

  const lessonHeader =
    screenLines.length > 0
      ? `[ACTIVE SCREEN CONTEXT — tailor your answer to what the user is currently viewing]\n${screenLines.join("\n")}\n\n`
      : "";

  // Final user message enriched cleanly only when context applies
  const enrichedUserPrompt = [
    lessonHeader.trim(),
    contextText ? `[REFERENCE EXCERPTS — use ONLY if directly relevant to the student's question]\n${contextText}` : "",
    `[STUDENT QUESTION]\n${query}`,
  ]
    .filter(Boolean)
    .join("\n\n");
  bedrockMessages.push({
    role: "user",
    content: [{ text: enrichedUserPrompt }],
  });

  // 4. Invoke Bedrock Nova Micro with Streaming
  const modelId = process.env.BEDROCK_LLM_MODEL_ID || "apac.amazon.nova-micro-v1:0";
  const systemPromptWithMode = `${SYSTEM_PROMPT}${MODE_INSTRUCTIONS[mode]}`;

  const command = new ConverseStreamCommand({
    modelId,
    system: [{ text: systemPromptWithMode }],
    messages: bedrockMessages,
    inferenceConfig: {
      maxTokens: 1000,
      temperature: mode === "review" ? 0.25 : 0.55,
      topP: 0.9,
    },
  });

  let bedrockStreamResponse;
  try {
    bedrockStreamResponse = await bedrockClient.send(command);
  } catch (err) {
    console.error("[bot:bedrock] Failed to start stream:", err);
    return new Response(
      JSON.stringify({
        error: "MODEL_UNAVAILABLE",
        message: "The AI model could not be reached right now. Please try again in a moment.",
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  // 5. Create Server-Sent Events (SSE) Stream
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        // Send initial metadata (sources & remaining quota)
        const metaEvent = `data: ${JSON.stringify({
          type: "meta",
          sources,
          remainingToday: rateLimitResult.remainingToday,
        })}\n\n`;
        controller.enqueue(encoder.encode(metaEvent));

        let inputTokens = 0;
        let outputTokens = 0;
        let latencyMs = 0;
        let emittedChars = 0;

        if (bedrockStreamResponse.stream) {
          for await (const chunk of bedrockStreamResponse.stream) {
            if (chunk.contentBlockDelta?.delta?.text) {
              const textChunk = chunk.contentBlockDelta.delta.text;
              emittedChars += textChunk.length;
              const textEvent = `data: ${JSON.stringify({
                type: "token",
                token: textChunk,
              })}\n\n`;
              controller.enqueue(encoder.encode(textEvent));
            }

            if (chunk.metadata?.usage) {
              inputTokens = chunk.metadata.usage.inputTokens || 0;
              outputTokens = chunk.metadata.usage.outputTokens || 0;
            }

            if (chunk.metadata?.metrics?.latencyMs) {
              latencyMs = chunk.metadata.metrics.latencyMs;
            }
          }
        }

        if (emittedChars === 0) {
          const emptyErr = `data: ${JSON.stringify({
            type: "error",
            message: "No response was generated. Please retry your prompt.",
          })}\n\n`;
          controller.enqueue(encoder.encode(emptyErr));
          controller.close();
          return;
        }

        // Fire-and-forget telemetry recording
        const embeddingTokens = Math.ceil(query.length / 4);
        recordQueryTelemetry({
          inputTokens: inputTokens || 350,
          outputTokens: outputTokens || 150,
          embeddingTokens,
          latencyMs,
          promptPreview: query,
          mode,
        }).catch((err) => console.error("[bot:telemetry] Log error:", err));

        const doneEvent = `data: ${JSON.stringify({ type: "done" })}\n\n`;
        controller.enqueue(encoder.encode(doneEvent));
        controller.close();
      } catch (streamErr) {
        console.error("[bot:stream] Stream error:", streamErr);
        const errorEvent = `data: ${JSON.stringify({
          type: "error",
          message: "Stream interrupted. Please try again.",
        })}\n\n`;
        controller.enqueue(encoder.encode(errorEvent));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Remaining-Today": String(rateLimitResult.remainingToday),
    },
  });
}
