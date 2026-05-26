"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Character } from "@/types";

interface CharacterCardProps {
  character: Character;
  selected: boolean;
  onSelect: () => void;
}

export function CharacterCard({ character, selected, onSelect }: CharacterCardProps) {
  const [pressed, setPressed] = useState(false);

  const isNan = character.id === "nan";

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className={cn(
        "group relative w-full text-left rounded-2xl border-2 p-5 transition-all duration-300 ease-out",
        "focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2",
        isNan
          ? "border-violet-200 bg-gradient-to-br from-violet-50 to-purple-100/80 focus-visible:ring-violet-300"
          : "border-cyan-200 bg-gradient-to-br from-cyan-50 to-sky-100/80 focus-visible:ring-cyan-300",
        selected && "ring-2 ring-offset-2",
        selected && (isNan ? "ring-violet-500 border-violet-400" : "ring-cyan-500 border-cyan-400"),
        (pressed || selected) && "animate-card-lift shadow-xl",
        !pressed && !selected && "shadow-md hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]"
      )}
    >
      <div
        className={cn(
          "absolute -right-2 -top-2 flex h-14 w-14 items-center justify-center rounded-full text-2xl shadow-lg transition-transform duration-300",
          isNan ? "bg-violet-500" : "bg-cyan-600",
          "group-hover:scale-110 group-hover:rotate-6"
        )}
      >
        {character.emoji}
      </div>

      <h3
        className={cn(
          "text-xl font-bold",
          isNan ? "text-violet-900" : "text-cyan-900"
        )}
      >
        {character.name}
      </h3>
      <p className="mt-1 text-sm font-medium opacity-80">{character.title}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        {character.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {character.expertise.map((tag) => (
          <li
            key={tag}
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium",
              isNan ? "bg-violet-200/60 text-violet-900" : "bg-cyan-200/60 text-cyan-900"
            )}
          >
            {tag}
          </li>
        ))}
      </ul>

      {selected && (
        <span
          className={cn(
            "mt-4 inline-flex items-center gap-1 text-sm font-semibold",
            isNan ? "text-violet-700" : "text-cyan-700"
          )}
        >
          ✓ เลือกแล้ว
        </span>
      )}
    </button>
  );
}
