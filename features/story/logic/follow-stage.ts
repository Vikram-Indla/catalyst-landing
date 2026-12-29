import { story } from "./state";

function followPointer(event: PointerEvent): void {
  if (event.pointerType !== "mouse") return;
  story.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
  story.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
}

/** Tells whether the stage is near the screen in a tab that shows, and follows the mouse. Returns what stops it. */
export function followStage(stage: Element, onLive: (isLive: boolean) => void): () => void {
  let isNear = false;
  const tell = () => {
    onLive(isNear && document.visibilityState === "visible");
  };
  const observer = new IntersectionObserver(
    (entries) => {
      isNear = entries.some((entry) => entry.isIntersecting);
      tell();
    },
    { rootMargin: "30% 0px" },
  );
  observer.observe(stage);
  document.addEventListener("visibilitychange", tell);
  window.addEventListener("pointermove", followPointer, { passive: true });
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", tell);
    window.removeEventListener("pointermove", followPointer);
  };
}
