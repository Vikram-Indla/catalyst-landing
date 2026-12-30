import { useEffect, useRef, useState } from "react";

/** Something a button opens: Escape closes it and gives the focus back to the button. */
export function useOpen() {
  const [isOpen, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);
  const close = () => {
    setOpen(false);
  };
  return { isOpen, setOpen, close, button };
}
