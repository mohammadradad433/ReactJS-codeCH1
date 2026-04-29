import { useState } from "react";

export default function useDropdown(items = []) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [selected, setSelected] = useState(null);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const toggle = () => setIsOpen((v) => !v);

  const selectItem = (item) => {
    setSelected(item);
    close();
  };

  // keyboard navigation
  const onKeyDown = (e) => {
    if (!isOpen && e.key === "ArrowDown") {
      open();
      return;
    }

    if (e.key === "Escape") {
      close();
    }

    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      setHighlightedIndex((i) =>
        i === items.length - 1 ? 0 : i + 1
      );
    }

    if (e.key === "ArrowUp") {
      setHighlightedIndex((i) =>
        i === 0 ? items.length - 1 : i - 1
      );
    }

    if (e.key === "Enter") {
      selectItem(items[highlightedIndex]);
    }
  };

  return {
    isOpen,
    selected,
    highlightedIndex,
    items,
    open,
    close,
    toggle,
    selectItem,
    onKeyDown,
  };
}