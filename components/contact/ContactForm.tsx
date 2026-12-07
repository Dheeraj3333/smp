"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ProjectTypeSelector } from "./ProjectTypeSelector";
import { GoalSelector } from "./GoalSelector";
import { BudgetSelector } from "./BudgetSelector";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Video Production"]);
  const [selectedGoal, setSelectedGoal] = useState<string>("Launch");
  const [selectedBudget, setSelectedBudget] = useState<string>("₹1L–₹3L");
  const [description, setDescription] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleToggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Please enter your name.";
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email))
      errs.email = "Please enter a valid work email address.";
    if (selectedTypes.length === 0)
      errs.types = "Please select at least one discipline.";
    if (!description.trim())
      errs.description = "Please provide a brief project summary.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate async submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center p-8 md:p-16 rounded-3xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10 text-center gap-6 min-h-[480px]">
        <div className="size-16 rounded-full bg-[#C8FF3D] text-[#0A0A0A] flex items-center justify-center shadow-lg">
          <CheckCircle2 className="size-8" />
        </div>
        <div className="flex flex-col gap-2 max-w-md">
          <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            INQUIRY RECEIVED
          </h3>
          <p className="text-sm text-[#77756D] leading-relaxed">
            Thank you, {name}. Our creative leads have received your dispatch and will review your project requirements within 24 business hours.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            setIsSuccess(false);
            setName("");
            setEmail("");
            setCompany("");
            setDescription("");
          }}
          className="mt-4"
        >
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 p-6 md:p-10 rounded-3xl bg-[#EAE7DC]/60 border border-[#0A0A0A]/10"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-semibold"
          >
            Your Name *
          </label>
          <Input
            id="contact-name"
            placeholder="e.g. Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && (
            <span className="text-xs text-red-600 font-mono">{errors.name}</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-email"
            className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-semibold"
          >
            Work Email *
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder="e.g. alex@brand.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <span className="text-xs text-red-600 font-mono">{errors.email}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-company"
          className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-semibold"
        >
          Company / Brand Name
        </label>
        <Input
          id="contact-company"
          placeholder="e.g. Aurora Motors"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <ProjectTypeSelector
        selectedTypes={selectedTypes}
        onToggleType={handleToggleType}
      />
      {errors.types && (
        <span className="text-xs text-red-600 font-mono">{errors.types}</span>
      )}

      <GoalSelector
        selectedGoal={selectedGoal}
        onSelectGoal={setSelectedGoal}
      />

      <BudgetSelector
        selectedBudget={selectedBudget}
        onSelectBudget={setSelectedBudget}
      />

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-description"
          className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-semibold"
        >
          Project Brief / Overview *
        </label>
        <Textarea
          id="contact-description"
          placeholder="Tell us about the project scope, timeline, deliverables, and what success looks like..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
        {errors.description && (
          <span className="text-xs text-red-600 font-mono">
            {errors.description}
          </span>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full bg-[#0A0A0A] text-[#F3F1E8] hover:bg-[#1C1C1C] hover:text-[#C8FF3D] transition-all py-6 font-semibold"
      >
        <span className="flex items-center justify-center gap-2">
          <span>{isSubmitting ? "Dispatching..." : "Let's make it happen"}</span>
          <ArrowUpRight className="size-5" />
        </span>
      </Button>
    </form>
  );
}
