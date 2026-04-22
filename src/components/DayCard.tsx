"use client";

import React, { useState, useRef } from "react";
import { DayData } from "@/data/courseData";
import { YTIcon, DocsIcon, CheckIcon } from "./Icons";

interface DayCardProps {
  data: DayData;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  completedTasks: Record<number, number[]>;
  onTaskToggle: (day: number, taskIndex: number) => void;
}

export function DayCard({ data, index, isExpanded, onToggle, completedTasks, onTaskToggle }: DayCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    }
  };

  const completedCount = (completedTasks[data.day] || []).length;
  const progress = Math.round((completedCount / data.tasks.length) * 100);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative rounded-2xl border transition-all duration-300 overflow-hidden mb-3 opacity-0 animate-slide-in`}
      style={{
        borderColor: isHovered || isExpanded ? `${data.color}60` : "#ffffff15",
        background: isHovered || isExpanded
          ? `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, ${data.color}12, #0d1117 60%), #0d1117`
          : "#0d1117",
        boxShadow: isHovered || isExpanded ? `0 0 40px ${data.color}20, 0 4px 24px #00000060` : "0 4px 16px #00000040",
        animationDelay: `${index * 0.08}s`,
        animationFillMode: "forwards"
      }}
    >
      {/* Glow line on left */}
      <div 
        className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300`}
        style={{
          background: isHovered || isExpanded ? data.color : "transparent",
          boxShadow: isHovered || isExpanded ? `0 0 12px ${data.color}` : "none",
        }} 
      />

      {/* Header */}
      <div
        onClick={onToggle}
        className="p-5 md:p-6 flex items-center gap-4 cursor-pointer"
      >
        {/* Day badge */}
        <div 
          className={`min-w-[52px] h-[52px] rounded-xl border flex flex-col items-center justify-center transition-transform duration-300 ${isHovered ? 'scale-105' : 'scale-100'}`}
          style={{
            background: `${data.color}18`,
            borderColor: `${data.color}40`,
          }}
        >
          <span className="text-[8px] font-mono tracking-widest" style={{ color: data.color }}>DAY</span>
          <span className="text-lg font-bold font-mono leading-none" style={{ color: data.color }}>{data.day}</span>
        </div>

        {/* Icon */}
        <div className={`text-3xl transition-all duration-300 ${isHovered ? 'drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]' : ''}`}>
          {data.icon}
        </div>

        {/* Title area */}
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="m-0 text-slate-100 font-bold text-lg">{data.title}</h3>
            {completedCount === data.tasks.length && completedCount > 0 && (
              <span 
                className="text-[10px] px-2 py-0.5 rounded-full font-mono border"
                style={{
                  background: `${data.color}25`,
                  color: data.color,
                  borderColor: `${data.color}50`
                }}
              >
                ✓ DONE
              </span>
            )}
          </div>
          <p className="m-0 text-xs md:text-sm text-slate-400 mt-1">
            {data.subtitle}
          </p>
        </div>

        {/* Progress ring */}
        <div className="flex flex-col items-center gap-1">
          <svg width="44" height="44" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="18" fill="none" stroke="#ffffff10" strokeWidth="3"/>
            <circle cx="22" cy="22" r="18" fill="none" stroke={data.color} strokeWidth="3"
              strokeDasharray={`${2 * Math.PI * 18}`}
              strokeDashoffset={`${2 * Math.PI * 18 * (1 - progress / 100)}`}
              strokeLinecap="round"
              transform="rotate(-90 22 22)"
              className="transition-all duration-500 ease-in-out"
            />
            <text x="22" y="26" textAnchor="middle" fill={data.color} fontSize="10" className="font-mono font-bold">
              {progress}%
            </text>
          </svg>
        </div>

        {/* Toggle arrow */}
        <div 
          className={`text-xl transition-transform duration-300`}
          style={{ 
            color: data.color,
            transform: isExpanded ? "rotate(180deg)" : "rotate(0)" 
          }}
        >
          ▾
        </div>
      </div>

      {/* Topics preview (not expanded) */}
      {!isExpanded && (
        <div className="px-6 pb-4 flex flex-wrap gap-2">
          {data.topics.slice(0, 4).map((t, i) => (
            <span key={i} className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10 font-mono">
              {t}
            </span>
          ))}
          {data.topics.length > 4 && (
            <span 
              className="text-[10px] px-2.5 py-1 rounded-full border font-mono"
              style={{
                background: `${data.color}12`,
                color: data.color,
                borderColor: `${data.color}30`
              }}
            >
              +{data.topics.length - 4} more
            </span>
          )}
        </div>
      )}

      {/* Expanded Content */}
      {isExpanded && (
        <div 
          className="px-6 pb-6 pt-2 border-t"
          style={{ borderColor: `${data.color}20` }}
        >
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            {/* Topics */}
            <div>
              <SectionLabel color={data.color} label="📚 TOPICS COVERED" />
              <div className="flex flex-col gap-1.5 mt-3">
                {data.topics.map((t, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span style={{ color: data.color }} className="mt-0.5 text-xs">›</span>
                    <span className="text-sm text-slate-300 leading-relaxed">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div>
              <SectionLabel color={data.color} label="🔗 RESOURCES & LINKS" />
              <div className="flex flex-col gap-2 mt-3">
                {data.resources.map((r, i) => (
                  <a 
                    key={i} 
                    href={r.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 p-2 px-3 rounded-lg border transition-all duration-200 text-xs hover:translate-x-1 group`}
                    style={{
                      background: r.type === "youtube" ? "#ff000012" : "#ffffff08",
                      borderColor: r.type === "youtube" ? "#ff000030" : "#ffffff12",
                      color: r.type === "youtube" ? "#ff4444" : "#94a3b8",
                    }}
                  >
                    {r.type === "youtube" ? <YTIcon /> : <DocsIcon />}
                    <span>{r.label}</span>
                    <span className="ml-auto opacity-50 group-hover:opacity-100 transition-opacity">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Tasks */}
          <div className="mt-6">
            <SectionLabel color={data.color} label="🎯 END OF DAY TASKS" />
            <div className="grid sm:grid-cols-2 gap-2 mt-3">
              {data.tasks.map((task, i) => {
                const done = (completedTasks[data.day] || []).includes(i);
                return (
                  <div
                    key={i}
                    onClick={(e) => { e.stopPropagation(); onTaskToggle(data.day, i); }}
                    className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer border transition-all duration-200 ${done ? 'bg-opacity-20' : 'bg-white/5'}`}
                    style={{
                      background: done ? `${data.color}12` : undefined,
                      borderColor: done ? `${data.color}40` : "#ffffff10",
                    }}
                  >
                    <div 
                      className={`min-w-[18px] h-[18px] rounded flex items-center justify-center border-2 transition-all duration-200 mt-0.5`}
                      style={{
                        borderColor: done ? data.color : "#ffffff25",
                        background: done ? data.color : "transparent",
                        color: "#000",
                      }}
                    >
                      {done && <CheckIcon />}
                    </div>
                    <span className={`text-xs leading-relaxed transition-colors ${done ? 'text-slate-100' : 'text-slate-400'}`}>
                      {task}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Outcomes */}
          <div className="mt-6">
            <SectionLabel color={data.color} label="✅ WHAT YOU'LL LEARN" />
            <div className="flex flex-wrap gap-2 mt-3">
              {data.outcomes.map((o, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-2 p-2 px-3 rounded-lg border"
                  style={{
                    background: `${data.color}10`,
                    borderColor: `${data.color}30`,
                  }}
                >
                  <span style={{ color: data.color }} className="text-sm">✓</span>
                  <span className="text-xs text-slate-300">{o}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionLabel({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${color}60, transparent)` }} />
      <span className="text-[10px] font-mono tracking-widest font-bold" style={{ color: color }}>{label}</span>
      <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${color}60, transparent)` }} />
    </div>
  );
}
