import { useEffect, useRef, useState } from "react";

export default function useModalA11y() {
  const [isOpen, setIsOpen] = useState(false);
  const lastFocusedElement = useRef(null);
  const modalRef = useRef(null);

  const open = () => {
    lastFocusedElement.current = document.activeElement;
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);

    setTimeout(() => {
      lastFocusedElement.current?.focus?.();
    }, 0);
  };

  // ESC + focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        close();
      }

      if (e.key !== "Tab") return;

      const modal = modalRef.current;
      if (!modal) return;

      const focusable = modal.querySelectorAll(
        "button, input, textarea, a, [tabindex]"
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return {
    isOpen,
    open,
    close,
    modalRef,
  };
}