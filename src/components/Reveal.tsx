import type { ReactNode, CSSProperties } from "react";
import { useReveal } from "../hooks";

export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }:
  { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "p" | "h2" }) {
  const ref = useReveal<HTMLElement>();
  const style = { "--d": `${delay}ms` } as CSSProperties;
  return <Tag ref={ref as never} className={`rv ${className}`} style={style}>{children}</Tag>;
}
