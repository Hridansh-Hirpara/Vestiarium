"use client";

import { useMemo, useState } from "react";
import { DemographicsStep } from "@/components/onboarding/demographics-step";

const steps = [
  { id: "demographics", label: "Personal info", description: "Profile and consent" },
  { id: "wardrobe", label: "Wardrobe", description: "Clothes and scents" },
  { id: "hairstyle", label: "Hair styling", description: "Optional styling setup" },
  { id: "exit", label: "Finish", description: "Dashboard entry" },
] as const;

export function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(0);

  const progress = useMemo(
    () => (((currentStep + 1) / steps.length) * 100).toFixed(0),
    [currentStep],
  );

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <DemographicsStep />;
      case 1:
        return <WardrobeSetupStepPlaceholder />;
      case 2:
        return <HairstyleSetupStepPlaceholder />;
      default:
        return <ExitStepPlaceholder />;
    }
  };

  const canGoBack = currentStep > 0;
  const canContinue = currentStep < steps.length - 1;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fff7ed_0%,#f8fafc_38%,#eef2ff_100%)] text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between rounded-full border border-white/60 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-500">Vestiarium</p>
            <p className="text-sm text-slate-500">Personal styling onboarding</p>
          </div>
          <button className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 sm:inline-flex">
            Save progress
          </button>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="rounded-[28px] border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur-sm sm:p-5">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-300 text-lg font-bold text-white">
                S
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Vestiarium Setup</p>
                <p className="text-xs text-slate-500">Build your personal profile</p>
              </div>
            </div>

            <div className="mb-5">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <nav className="space-y-3">
              {steps.map((step, index) => {
                const isActive = currentStep === index;
                const isCompleted = currentStep > index;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setCurrentStep(index)}
                    className={`flex w-full items-start gap-3 rounded-2xl border px-3 py-3 text-left transition ${
                      isActive
                        ? "border-rose-200 bg-rose-50 shadow-sm"
                        : isCompleted
                          ? "border-emerald-200 bg-emerald-50"
                          : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        isActive
                          ? "bg-slate-900 text-white"
                          : isCompleted
                            ? "bg-emerald-500 text-white"
                            : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {index + 1}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800">{step.label}</p>
                      <p className="text-xs text-slate-500">{step.description}</p>
                    </div>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 p-4 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Time</p>
              <p className="mt-2 text-2xl font-semibold">~30 minutes</p>
              <p className="mt-1 text-sm text-slate-300">Your profile will be tailored in one go.</p>
            </div>
          </aside>

          <main className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
            {renderStep()}

            <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setCurrentStep((step) => Math.max(0, step - 1))}
                disabled={!canGoBack}
                className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Back
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep((step) => Math.min(steps.length - 1, step + 1))}
                disabled={!canContinue}
                className="rounded-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function WardrobeSetupStepPlaceholder() {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-500">Step 2</p>
      <h2 className="text-3xl font-bold text-slate-900">Wardrobe & fragrance</h2>
      <p className="max-w-2xl text-base text-slate-600">
        Upload your essentials, perfume details, and the occasions you want to dress for.
      </p>
    </div>
  );
}

function HairstyleSetupStepPlaceholder() {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-500">Step 3</p>
      <h2 className="text-3xl font-bold text-slate-900">Optional hair styling</h2>
      <p className="max-w-2xl text-base text-slate-600">
        Share your hair type, tools, and facial selfies for personalized hair guidance.
      </p>
    </div>
  );
}

function ExitStepPlaceholder() {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-500">Step 4</p>
      <h2 className="text-3xl font-bold text-slate-900">You’re ready to go</h2>
      <p className="max-w-2xl text-base text-slate-600">
        Choose how you'd like to finish onboarding before entering your dashboard.
      </p>
    </div>
  );
}
