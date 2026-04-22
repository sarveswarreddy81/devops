"use client";

import React, { useState } from "react";
import { courseData } from "@/data/courseData";
import { DayCard } from "@/components/DayCard";

export default function DevOpsCoursePage() {
  const [expandedDay, setExpandedDay] = useState<number | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Record<number, number[]>>({});
  const [filter, setFilter] = useState("all");

  const totalTasks = courseData.reduce((a, d) => a + d.tasks.length, 0);
  const doneTasks = Object.values(completedTasks).reduce((a, arr) => a + arr.length, 0);
  const overallProgress = Math.round((doneTasks / totalTasks) * 100);
  const daysCompleted = courseData.filter(d => (completedTasks[d.day] || []).length === d.tasks.length).length;

  const handleTaskToggle = (day: number, taskIndex: number) => {
    setCompletedTasks(prev => {
      const curr = prev[day] || [];
      const next = curr.includes(taskIndex) ? curr.filter(i => i !== taskIndex) : [...curr, taskIndex];
      return { ...prev, [day]: next };
    });
  };

  const filteredData = courseData.filter(d => {
    if (filter === "all") return true;
    if (filter === "done") return (completedTasks[d.day] || []).length === d.tasks.length;
    if (filter === "inprogress") {
      const c = (completedTasks[d.day] || []).length;
      return c > 0 && c < d.tasks.length;
    }
    if (filter === "todo") return (completedTasks[d.day] || []).length === 0;
    return true;
  });

  return (
    <main className="min-h-screen bg-[#080c12] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-400">
      {/* Ambient background dots */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff06 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />

      <div className="relative z-10 max-w-4xl mx-auto px-5 py-12">
        
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 bg-emerald-500/10 border border-emerald-500/30 text-[10px] md:text-xs text-emerald-400 font-mono tracking-widest">
            <span className="animate-pulse-fast inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
            BEGINNER DEVOPS COURSE
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-100 mb-4 tracking-tight leading-[1.1]">
            From Zero to{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
              DevOps Engineer
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            7 days · Hands-on tasks · Real-world skills · Production-ready
          </p>
        </header>

        {/* Progress Dashboard */}
        <section className="p-6 md:p-8 rounded-2xl mb-10 bg-gradient-to-br from-[#0d1117] to-[#111827] border border-white/10 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Days Completed", value: `${daysCompleted}/7`, color: "text-emerald-400" },
              { label: "Tasks Done", value: `${doneTasks}/${totalTasks}`, color: "text-cyan-400" },
              { label: "Overall Progress", value: `${overallProgress}%`, color: "text-purple-400" },
              { label: "Time Estimate", value: "~7 days", color: "text-amber-400" },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
                <div className={`text-xl md:text-2xl font-bold font-mono ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">COURSE PROGRESS</span>
              <span className="text-sm text-emerald-400 font-mono font-bold">{overallProgress}%</span>
            </div>
            <div className="h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(52,211,153,0.4)]"
                style={{ width: `${overallProgress}%` }} />
            </div>
          </div>
        </section>

        {/* Filter tabs */}
        <nav className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none">
          {[
            { key: "all", label: "All Days" },
            { key: "todo", label: "Not Started" },
            { key: "inprogress", label: "In Progress" },
            { key: "done", label: "Completed" },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-mono transition-all duration-200 border ${
                filter === f.key 
                  ? "bg-emerald-400/15 border-emerald-400/40 text-emerald-400" 
                  : "bg-white/5 border-white/10 text-slate-500 hover:bg-white/10 hover:text-slate-300"
              }`}
            >
              {f.label}
            </button>
          ))}
        </nav>

        {/* Course Cards */}
        <div className="space-y-4">
          {filteredData.length === 0 ? (
            <div className="text-center py-20 px-6 bg-white/5 rounded-2xl border border-dashed border-white/10">
              <p className="text-slate-500 font-mono text-sm">No days match the active filter.</p>
            </div>
          ) : (
            filteredData.map((day, idx) => (
              <DayCard
                key={day.day}
                data={day}
                index={idx}
                isExpanded={expandedDay === day.day}
                onToggle={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                completedTasks={completedTasks}
                onTaskToggle={handleTaskToggle}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 py-8 border-t border-white/5">
          <p className="text-slate-500 text-xs font-mono">
            Structured Next.js Project · Built for Education
          </p>
          <div className="mt-2 text-[10px] text-slate-600">
            Click any day to expand · Check tasks to track progress · Click links to learn
          </div>
        </footer>
      </div>
    </main>
  );
}
