"use client";

import { cn } from "@/lib/utils";

interface GoalSelectorProps {
  selectedGoal: string;
  onSelectGoal: (goal: string) => void;
}

const goalsList = [
  "Launch",
  "Grow",
  "Rebrand",
  "Generate Leads",
  "Other",
];

export function GoalSelector({
  selectedGoal,
  onSelectGoal,
}: GoalSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-semibold">
        Primary Objective / Goal *
      </label>
      <div className="flex flex-wrap gap-2">
        {goalsList.map((goal) => {
          const isSelected = selectedGoal === goal;
          return (
            <button
              type="button"
              key={goal}
              onClick={() => onSelectGoal(goal)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 border select-none",
                isSelected
                  ? "bg-[#0A0A0A] text-[#C8FF3D] border-[#0A0A0A] font-bold shadow-sm"
                  : "bg-[#EAE7DC]/60 text-[#77756D] border-[#0A0A0A]/10 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
              )}
              data-cursor="button"
            >
              {goal}
            </button>
          );
        })}
      </div>
    </div>
  );
}
