/**
 * Runs `callback` once the page has loaded and the browser is free, so
 * below-the-fold extras never compete with the content. Returns a cancel function.
 */
export function whenIdle(callback: () => void): () => void {
  let idleId: number | undefined;
  let timerId: ReturnType<typeof setTimeout> | undefined;

  const schedule = () => {
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(callback, { timeout: 2000 });
    } else {
      // Safari without requestIdleCallback
      timerId = setTimeout(callback, 300);
    }
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
    if (timerId !== undefined) clearTimeout(timerId);
  };
}
