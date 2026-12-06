"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { PlusIcon } from "./icons";

interface Props {
  children: ReactNode;
  maxHeight?: number;
  buttonMore?: string;
  buttonLess?: string;
  className?: string;
  fade?: "surface" | "base" | "none";
}

export function Expandable({
  children,
  maxHeight = 120,
  buttonMore = "Ver más",
  buttonLess = "Ver menos",
  className = "",
  fade = "surface",
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const [contentHeight, setContentHeight] = useState(maxHeight);
  const [needsTruncation, setNeedsTruncation] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const element = contentRef.current;
    if (!element) return;

    const measure = () => {
      const height = element.scrollHeight;
      setContentHeight(height);
      setNeedsTruncation(height > maxHeight + 2);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [maxHeight]);

  const visibleHeight = expanded ? contentHeight : Math.min(contentHeight, maxHeight);

  return (
    <div className={`expandable-wrap ${className}`}>
      <div
        id={id}
        ref={contentRef}
        className="expandable-content"
        style={{ height: visibleHeight, overflow: "hidden", position: "relative" }}
      >
        {children}
        {!expanded && needsTruncation && fade !== "none" ? (
          <div className={`expandable-fade expandable-fade--${fade}`} />
        ) : null}
      </div>
      {needsTruncation ? (
        <button
          className={`expandable-toggle${expanded ? " is-open" : ""}`}
          onClick={() => setExpanded((value) => !value)}
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
        >
          <PlusIcon width={14} height={14} />
          {expanded ? buttonLess : buttonMore}
        </button>
      ) : null}
    </div>
  );
}
