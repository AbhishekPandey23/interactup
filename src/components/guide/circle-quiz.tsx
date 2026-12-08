"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { InitiativeCard } from "@/components/initiatives/initiative-card";
import type { Initiative, QuizContent } from "@/content/types";
import { cn } from "@/lib/utils";

type Answers = Partial<Record<QuizContent["questions"][number]["id"], string>>;

function recommend(quiz: QuizContent, answers: Answers, initiatives: Initiative[]) {
  const ids = (answers.priority && quiz.byPriority[answers.priority]) || (answers.profile && quiz.byProfile[answers.profile]) || [];
  return ids.map((id) => initiatives.find((item) => item.id === id)).filter((item): item is Initiative => Boolean(item));
}

export function CircleQuiz({ quiz, initiatives }: { quiz: QuizContent; initiatives: Initiative[] }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const total = quiz.questions.length;
  const done = step >= total;

  function go(next: number) {
    setStep(next);
    // Move focus to the new question or the results so screen readers hear the change.
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  if (done) {
    const matches = recommend(quiz, answers, initiatives);
    const note = answers.commitment ? quiz.commitmentNotes[answers.commitment] : null;
    return (
      <div>
        <p className="label-mono text-muted-foreground">The end → your start</p>
        <h2 ref={headingRef} tabIndex={-1} className="mt-2 rounded-md text-4xl leading-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-6xl">
          Your{" "}
          <span className="inline-block rounded-full bg-violet px-[0.2em] pb-[0.05em] text-violet-foreground">circles</span>.
        </h2>
        {note && <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{note}</p>}
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((item) => (
            <li key={item.id}>
              <InitiativeCard item={item} />
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          size="lg"
          className="mt-8 h-11 rounded-full px-5"
          onClick={() => {
            setAnswers({});
            go(0);
          }}
        >
          <RotateCcw data-icon="inline-start" aria-hidden /> Start again
        </Button>
      </div>
    );
  }

  const question = quiz.questions[step];
  const value = answers[question.id] ?? "";

  return (
    <div className="max-w-3xl">
      {/* Step rail, like the chapters on the home page */}
      <ol className="flex items-center" aria-hidden>
        {quiz.questions.map((q, index) => (
          <li key={q.id} className="flex items-center">
            <span
              className={cn(
                "grid h-8 min-w-9 place-items-center rounded-md border font-mono text-xs font-semibold transition-colors",
                index === step
                  ? "border-primary bg-primary text-primary-foreground"
                  : index < step
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground"
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            {index < total - 1 && <span className={cn("h-px w-8", index < step ? "bg-foreground" : "bg-border")} />}
          </li>
        ))}
        <li className="label-mono ml-4 text-muted-foreground">
          {step < total - 1 ? "Up next → " : "Last one → "}
          <span className="text-foreground">{step < total - 1 ? `Question ${step + 2}` : "Your circles"}</span>
        </li>
      </ol>
      <p className="label-mono mt-8 text-muted-foreground">
        Question {step + 1} of {total}
      </p>
      <h2 ref={headingRef} tabIndex={-1} id={`q-${question.id}`} className="mt-2 rounded-md text-4xl leading-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-5xl">
        {question.question}
      </h2>
      <RadioGroup
        aria-labelledby={`q-${question.id}`}
        value={value}
        onValueChange={(next) => setAnswers((prev) => ({ ...prev, [question.id]: String(next) }))}
        className="mt-6 gap-3"
      >
        {question.options.map((option) => (
          <label
            key={option.id}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-2xl border bg-card p-4 text-base transition-colors hover:bg-muted",
              value === option.id ? "border-primary ring-2 ring-primary/30" : "border-border"
            )}
          >
            <RadioGroupItem value={option.id} />
            {option.label}
          </label>
        ))}
      </RadioGroup>
      <div className="mt-8 flex items-center justify-between gap-3">
        <Button variant="ghost" size="lg" className="h-11 rounded-full px-4" disabled={step === 0} onClick={() => go(step - 1)}>
          <ArrowLeft data-icon="inline-start" aria-hidden /> Back
        </Button>
        <Button size="lg" className="h-11 rounded-full px-6" disabled={!value} onClick={() => go(step + 1)}>
          {step === total - 1 ? "See my circles" : "Next"} <ArrowRight data-icon="inline-end" aria-hidden />
        </Button>
      </div>
    </div>
  );
}
