"use client";

import React, { createContext, useContext, useState, useEffect, useLayoutEffect, useCallback } from "react";
import type {
  UserProgressData,
  BookmarkedLesson,
  LessonNote,
  QuizResult,
} from "@/lib/firebase";
import { calculateStreakDays } from "@/lib/badges";
import { mergeQuizResults } from "@/lib/quiz-analytics";
import { isFirebaseConfigured } from "@/lib/firebase-config";
import { whenIdle } from "@/lib/when-idle";
import type { User as FirebaseUser } from "firebase/auth";

// The Firebase SDK is the largest script on the site, so it loads after the page.
const loadFirebase = () => import("@/lib/firebase");

async function saveUserProgress(uid: string, data: UserProgressData) {
  const firebase = await loadFirebase();
  await firebase.saveUserProgress(uid, data);
}

interface CompletedLesson {
  trackSlug: string;
  moduleSlug: string;
  lessonSlug: string;
  completedAt: number;
}

interface ProgressContextType {
  user: FirebaseUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  isFirebaseConfigured: boolean;
  completed: CompletedLesson[];
  bookmarks: BookmarkedLesson[];
  notes: Record<string, LessonNote>;
  quizResults: Record<string, QuizResult>;
  simulatorUsage: Record<string, number>;
  mistakeViews: Record<string, number>;
  lessonViews: Record<string, number>;
  getCompletedCountForTrack: (trackSlug: string) => number;
  getTrackProgress: (trackSlug: string, totalLessons: number) => number;
  isComplete: (trackSlug: string, moduleSlug: string, lessonSlug: string) => boolean;
  markComplete: (trackSlug: string, moduleSlug: string, lessonSlug: string) => Promise<void>;
  markIncomplete: (trackSlug: string, moduleSlug: string, lessonSlug: string) => Promise<void>;
  isBookmarked: (trackSlug: string, moduleSlug: string, lessonSlug: string) => boolean;
  toggleBookmark: (trackSlug: string, moduleSlug: string, lessonSlug: string) => Promise<void>;
  getNote: (trackSlug: string, moduleSlug: string, lessonSlug: string) => string;
  saveNote: (trackSlug: string, moduleSlug: string, lessonSlug: string, content: string) => Promise<void>;
  deleteNote: (trackSlug: string, moduleSlug: string, lessonSlug: string) => Promise<void>;
  saveQuizResult: (result: QuizResult) => Promise<void>;
  getStreakDays: () => number;
  trackSimulatorUsage: (simulatorId: string) => Promise<void>;
  trackMistakeView: (mistakeId: string) => Promise<void>;
  trackLessonView: (trackSlug: string, moduleSlug: string, lessonSlug: string) => Promise<void>;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "roadtochain_progress";

const defaultProgress: Omit<UserProgressData, "updatedAt"> = {
  completed: [],
  bookmarks: [],
  notes: {},
  quizResults: {},
  simulatorUsage: {},
  mistakeViews: {},
  lessonViews: {},
};

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState<Omit<UserProgressData, "updatedAt">>(defaultProgress);

  // Helper to load local state
  const loadLocalProgress = (): Omit<UserProgressData, "updatedAt"> => {
    if (typeof window === "undefined") return defaultProgress;
    try {
      const data = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          completed: parsed.completed || [],
          bookmarks: parsed.bookmarks || [],
          notes: parsed.notes || {},
          quizResults: parsed.quizResults || {},
          simulatorUsage: parsed.simulatorUsage || {},
          mistakeViews: parsed.mistakeViews || {},
          lessonViews: parsed.lessonViews || {},
        };
      }
    } catch (e) {
      console.error("Error reading local progress:", e);
    }
    return defaultProgress;
  };

  // Helper to save progress (both local and optionally Firebase)
  const saveProgress = useCallback(async (
    newProgress: Omit<UserProgressData, "updatedAt">,
    currentUser: FirebaseUser | null
  ) => {
    setProgress(newProgress);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newProgress));
      } catch (e) {
        console.error("Error saving local progress:", e);
      }
    }
    if (currentUser && isFirebaseConfigured) {
      await saveUserProgress(currentUser.uid, {
        ...newProgress,
        updatedAt: Date.now(),
      });
    }
  }, []);

  // Read saved progress before any child effect runs. Lesson pages record a view
  // as soon as they mount, and that write would otherwise replace the visitor's
  // saved progress with an empty record.
  useLayoutEffect(() => {
    setProgress(loadLocalProgress());
  }, []);

  // Listen to Auth State
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    let unsubscribe = () => {};

    const onAuthChange = async (firebaseUser: FirebaseUser | null) => {
      setUser(firebaseUser);
      setLoading(true);
      
      if (firebaseUser) {
        // Logged in: Load from Firebase
        const { loadUserProgress } = await loadFirebase();
        const dbProgress = await loadUserProgress(firebaseUser.uid);
        if (dbProgress) {
          // Merge local and db progress, taking latest or merging completions
          const local = loadLocalProgress();
          const mergedCompletions = [...(dbProgress.completed || [])];
          
          local.completed.forEach((locItem) => {
            const exists = mergedCompletions.some(
              (dbItem) =>
                dbItem.trackSlug === locItem.trackSlug &&
                dbItem.moduleSlug === locItem.moduleSlug &&
                dbItem.lessonSlug === locItem.lessonSlug
            );
            if (!exists) {
              mergedCompletions.push(locItem);
            }
          });

          const mergedBookmarks = [...(dbProgress.bookmarks || [])];
          (local.bookmarks || []).forEach((locBm) => {
            const exists = mergedBookmarks.some(
              (b) =>
                b.trackSlug === locBm.trackSlug &&
                b.moduleSlug === locBm.moduleSlug &&
                b.lessonSlug === locBm.lessonSlug
            );
            if (!exists) mergedBookmarks.push(locBm);
          });

          const mergedProgress = {
            completed: mergedCompletions,
            bookmarks: mergedBookmarks,
            notes: { ...(local.notes || {}), ...(dbProgress.notes || {}) },
            quizResults: mergeQuizResults(local.quizResults, dbProgress.quizResults),
            simulatorUsage: { ...local.simulatorUsage, ...dbProgress.simulatorUsage },
            mistakeViews: { ...local.mistakeViews, ...dbProgress.mistakeViews },
            lessonViews: { ...local.lessonViews, ...dbProgress.lessonViews },
          };
          
          await saveProgress(mergedProgress, firebaseUser);
        } else {
          // No DB progress yet: save local progress to DB
          const local = loadLocalProgress();
          await saveProgress(local, firebaseUser);
        }
      } else {
        // Logged out: fallback to local storage
        const local = loadLocalProgress();
        setProgress(local);
      }
      setLoading(false);
    };

    const cancelIdle = whenIdle(() => {
      loadFirebase()
        .then((firebase) => {
          if (!cancelled) unsubscribe = firebase.subscribeToAuth(onAuthChange);
        })
        .catch((error) => {
          console.error("Could not load sign-in:", error);
          if (!cancelled) setLoading(false);
        });
    });

    return () => {
      cancelled = true;
      cancelIdle();
      unsubscribe();
    };
  }, [saveProgress]);

  const signInWithGoogle = async () => {
    try {
      setLoading(true);
      const { loginWithGoogle } = await loadFirebase();
      await loginWithGoogle();
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      const { logoutUser } = await loadFirebase();
      await logoutUser();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCompletedCountForTrack = useCallback((trackSlug: string) => {
    return progress.completed.filter((item) => item.trackSlug === trackSlug).length;
  }, [progress.completed]);

  const getTrackProgress = useCallback((trackSlug: string, totalLessons: number) => {
    if (totalLessons === 0) return 0;
    const completedCount = getCompletedCountForTrack(trackSlug);
    return Math.round((completedCount / totalLessons) * 100);
  }, [getCompletedCountForTrack]);

  const isComplete = useCallback((trackSlug: string, moduleSlug: string, lessonSlug: string) => {
    return progress.completed.some(
      (item) =>
        item.trackSlug === trackSlug &&
        item.moduleSlug === moduleSlug &&
        item.lessonSlug === lessonSlug
    );
  }, [progress.completed]);

  const markComplete = useCallback(async (trackSlug: string, moduleSlug: string, lessonSlug: string) => {
    setProgress((prev) => {
      const alreadyComplete = prev.completed.some(
        (item) =>
          item.trackSlug === trackSlug &&
          item.moduleSlug === moduleSlug &&
          item.lessonSlug === lessonSlug
      );
      if (alreadyComplete) return prev;
      
      const newCompleted = [
        ...prev.completed,
        { trackSlug, moduleSlug, lessonSlug, completedAt: Date.now() },
      ];
      const updated = { ...prev, completed: newCompleted };
      
      if (typeof window !== "undefined") {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      }
      if (user && isFirebaseConfigured) {
        saveUserProgress(user.uid, {
          ...updated,
          updatedAt: Date.now(),
        }).catch(console.error);
      }
      return updated;
    });
  }, [user]);

  const markIncomplete = useCallback(async (trackSlug: string, moduleSlug: string, lessonSlug: string) => {
    setProgress((prev) => {
      const newCompleted = prev.completed.filter(
        (item) =>
          !(
            item.trackSlug === trackSlug &&
            item.moduleSlug === moduleSlug &&
            item.lessonSlug === lessonSlug
          )
      );
      const updated = { ...prev, completed: newCompleted };
      
      if (typeof window !== "undefined") {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      }
      if (user && isFirebaseConfigured) {
        saveUserProgress(user.uid, {
          ...updated,
          updatedAt: Date.now(),
        }).catch(console.error);
      }
      return updated;
    });
  }, [user]);

  const trackSimulatorUsage = useCallback(async (simulatorId: string) => {
    setProgress((prev) => {
      const currentCount = prev.simulatorUsage[simulatorId] || 0;
      const newUsage = {
        ...prev.simulatorUsage,
        [simulatorId]: currentCount + 1,
      };
      const updated = { ...prev, simulatorUsage: newUsage };
      
      if (typeof window !== "undefined") {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      }
      if (user && isFirebaseConfigured) {
        saveUserProgress(user.uid, {
          ...updated,
          updatedAt: Date.now(),
        }).catch(console.error);
      }
      return updated;
    });
  }, [user]);

  const trackMistakeView = useCallback(async (mistakeId: string) => {
    setProgress((prev) => {
      const currentCount = prev.mistakeViews[mistakeId] || 0;
      const newViews = {
        ...prev.mistakeViews,
        [mistakeId]: currentCount + 1,
      };
      const updated = { ...prev, mistakeViews: newViews };
      
      if (typeof window !== "undefined") {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      }
      if (user && isFirebaseConfigured) {
        saveUserProgress(user.uid, {
          ...updated,
          updatedAt: Date.now(),
        }).catch(console.error);
      }
      return updated;
    });
  }, [user]);

  const trackLessonView = useCallback(async (trackSlug: string, moduleSlug: string, lessonSlug: string) => {
    const key = `${trackSlug}/${moduleSlug}/${lessonSlug}`;
    setProgress((prev) => {
      const currentCount = prev.lessonViews[key] || 0;
      const newViews = {
        ...prev.lessonViews,
        [key]: currentCount + 1,
      };
      const updated = { ...prev, lessonViews: newViews };
      
      if (typeof window !== "undefined") {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      }
      if (user && isFirebaseConfigured) {
        saveUserProgress(user.uid, {
          ...updated,
          updatedAt: Date.now(),
        }).catch(console.error);
      }
      return updated;
    });
  }, [user]);

  const isBookmarked = useCallback(
    (trackSlug: string, moduleSlug: string, lessonSlug: string) => {
      return (progress.bookmarks || []).some(
        (b) =>
          b.trackSlug === trackSlug &&
          b.moduleSlug === moduleSlug &&
          b.lessonSlug === lessonSlug
      );
    },
    [progress.bookmarks]
  );

  const toggleBookmark = useCallback(
    async (trackSlug: string, moduleSlug: string, lessonSlug: string) => {
      setProgress((prev) => {
        const current = prev.bookmarks || [];
        const exists = current.some(
          (b) =>
            b.trackSlug === trackSlug &&
            b.moduleSlug === moduleSlug &&
            b.lessonSlug === lessonSlug
        );
        const nextBookmarks = exists
          ? current.filter(
              (b) =>
                !(
                  b.trackSlug === trackSlug &&
                  b.moduleSlug === moduleSlug &&
                  b.lessonSlug === lessonSlug
                )
            )
          : [
              ...current,
              { trackSlug, moduleSlug, lessonSlug, bookmarkedAt: Date.now() },
            ];
        const updated = { ...prev, bookmarks: nextBookmarks };
        if (typeof window !== "undefined") {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        }
        if (user && isFirebaseConfigured) {
          saveUserProgress(user.uid, {
            ...updated,
            updatedAt: Date.now(),
          }).catch(console.error);
        }
        return updated;
      });
    },
    [user]
  );

  const getNote = useCallback(
    (trackSlug: string, moduleSlug: string, lessonSlug: string) => {
      const key = `${trackSlug}/${moduleSlug}/${lessonSlug}`;
      return progress.notes?.[key]?.content || "";
    },
    [progress.notes]
  );

  const saveNote = useCallback(
    async (
      trackSlug: string,
      moduleSlug: string,
      lessonSlug: string,
      content: string
    ) => {
      const key = `${trackSlug}/${moduleSlug}/${lessonSlug}`;
      setProgress((prev) => {
        const nextNotes = {
          ...(prev.notes || {}),
          [key]: { content, updatedAt: Date.now() },
        };
        const updated = { ...prev, notes: nextNotes };
        if (typeof window !== "undefined") {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        }
        if (user && isFirebaseConfigured) {
          saveUserProgress(user.uid, {
            ...updated,
            updatedAt: Date.now(),
          }).catch(console.error);
        }
        return updated;
      });
    },
    [user]
  );

  const deleteNote = useCallback(
    async (trackSlug: string, moduleSlug: string, lessonSlug: string) => {
      const key = `${trackSlug}/${moduleSlug}/${lessonSlug}`;
      setProgress((prev) => {
        const nextNotes = { ...(prev.notes || {}) };
        delete nextNotes[key];
        const updated = { ...prev, notes: nextNotes };
        if (typeof window !== "undefined") {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        }
        if (user && isFirebaseConfigured) {
          saveUserProgress(user.uid, {
            ...updated,
            updatedAt: Date.now(),
          }).catch(console.error);
        }
        return updated;
      });
    },
    [user]
  );

  const saveQuizResult = useCallback(
    async (result: QuizResult) => {
      setProgress((prev) => {
        const nextQuizResults = {
          ...(prev.quizResults || {}),
          [result.quizId]: result,
        };
        const updated = { ...prev, quizResults: nextQuizResults };
        if (typeof window !== "undefined") {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        }
        if (user && isFirebaseConfigured) {
          saveUserProgress(user.uid, {
            ...updated,
            updatedAt: Date.now(),
          }).catch(console.error);
        }
        return updated;
      });
    },
    [user]
  );

  const getStreakDays = useCallback(() => {
    return calculateStreakDays(progress.completed.map((c) => c.completedAt));
  }, [progress.completed]);

  return (
    <ProgressContext.Provider
      value={{
        user,
        loading,
        signInWithGoogle,
        logout,
        isFirebaseConfigured,
        completed: progress.completed,
        bookmarks: progress.bookmarks || [],
        notes: progress.notes || {},
        quizResults: progress.quizResults || {},
        simulatorUsage: progress.simulatorUsage,
        mistakeViews: progress.mistakeViews,
        lessonViews: progress.lessonViews,
        getCompletedCountForTrack,
        getTrackProgress,
        isComplete,
        markComplete,
        markIncomplete,
        isBookmarked,
        toggleBookmark,
        getNote,
        saveNote,
        deleteNote,
        saveQuizResult,
        getStreakDays,
        trackSimulatorUsage,
        trackMistakeView,
        trackLessonView,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
};
