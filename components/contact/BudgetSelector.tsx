"use client";

import { cn } from "@/lib/utils";

interface BudgetSelectorProps {
  selectedBudget: string;
  onSelectBudget: (budget: string) => void;
}

const budgetTiers = [
  "₹50K–₹1L",
  "₹1L–₹3L",
  "₹3L–₹5L",
  "₹5L+",
  "Not sure",
];

export function BudgetSelector({
  selectedBudget,
  onSelectBudget,
}: BudgetSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-semibold">
        Anticipated Budget (INR) *
      </label>
      <div className="flex flex-wrap gap-2">
        {budgetTiers.map((tier) => {
          const isSelected = selectedBudget === tier;
          return (
            <button
              type="button"
              key={tier}
              onClick={() => onSelectBudget(tier)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 border select-none",
                isSelected
                  ? "bg-[#0A0A0A] text-[#C8FF3D] border-[#0A0A0A] font-bold shadow-sm"
                  : "bg-[#EAE7DC]/60 text-[#77756D] border-[#0A0A0A]/10 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
              )}
              data-cursor="button"
            >
              {tier}
            </button>
          );
        })}
      </div>
    </div>
  );
}
