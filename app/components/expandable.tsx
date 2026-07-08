"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  maxHeight?: number;
  buttonMore?: string;
  buttonLess?: string;
  className?: string;
}

export function Expandable({
  children,
  maxHeight = 120,
  buttonMore = "Ver más",
  buttonLess = "Ver menos",
  className = "",
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const [needsTruncation, setNeedsTruncation] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (el) {
      setNeedsTruncation(el.scrollHeight > maxHeight);
    }
  }, [maxHeight]);

  return (
    <div className={`expandable-wrap ${className}`}>
      <div
        ref={contentRef}
        className="expandable-content"
        style={{
          maxHeight: expanded ? "none" : `${maxHeight}px`,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {children}
        {!expanded && needsTruncation && <div className="expandable-fade" />}
      </div>
      {needsTruncation && (
        <button
          className="expandable-toggle"
          onClick={() => setExpanded((v) => !v)}
          type="button"
        >
          {expanded ? buttonLess : buttonMore}
        </button>
      )}
    </div>
  );
}
