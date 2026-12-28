"use client";

import type { HTMLAttributes } from "react";
import { useGlassPointer } from "@/lib/useGlassPointer";

export default function GlassPill({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const glass = useGlassPointer<HTMLDivElement>();
  return (
    <div
      {...glass}
      {...props}
      className={`glass-pill glass-reactive relative ${className}`}
    />
  );
}
