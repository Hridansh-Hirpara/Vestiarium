"use client";

import { useState } from "react";

export function DemographicsStep() {
  const [locationGranted, setLocationGranted] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-500">
            Step 1 of 4
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tell us about you
          </h1>
        </div>

        <div className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
          Personal info
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Age" htmlFor="age">
          <input id="age" type="number" min={12} max={100} placeholder="28" className="input" />
        </Field>

        <Field label="Gender" htmlFor="gender">
          <select id="gender" defaultValue="" className="input appearance-none">
            <option value="" disabled>
              Select
            </option>
            <option>Woman</option>
            <option>Man</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
        </Field>

        <Field label="Nationality" htmlFor="nationality">
          <input id="nationality" type="text" placeholder="Indian" className="input" />
        </Field>

        <Field label="Wake-up time" htmlFor="wakeTime">
          <input id="wakeTime" type="time" className="input" />
        </Field>

        <Field label="Occupation" htmlFor="occupationType" className="md:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <select id="occupationType" defaultValue="" className="input appearance-none">
              <option value="" disabled>
                Studying or working?
              </option>
              <option>Studying</option>
              <option>Working full-time</option>
              <option>Working part-time</option>
              <option>Freelancing</option>
              <option>Other</option>
            </select>
            <input
              type="text"
              placeholder="e.g. UI designer, final year student"
              className="input"
            />
          </div>
        </Field>

        <Field label="Dressing time budget" htmlFor="dressingTimeBudget">
          <div className="relative">
            <input id="dressingTimeBudget" type="number" min={5} step={5} placeholder="20" className="input pr-12" />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-slate-500">
              min
            </span>
          </div>
        </Field>

        <Field label="Shopping budget" htmlFor="shoppingBudget">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-slate-500">
              ₹
            </span>
            <input
              id="shoppingBudget"
              type="number"
              min={0}
              placeholder="  25000"
              className="input pl-8"
            />
          </div>
        </Field>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-base font-semibold text-amber-900">Location access</p>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              We use your location to pull local weather data and recommend outfits, fragrances,
              and seasonal style choices that fit your environment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLocationGranted((current) => !current)}
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            {locationGranted ? "Location enabled" : "Enable location"}
          </button>
        </div>

        {locationGranted && (
          <p className="mt-4 text-sm text-emerald-700">
            Location access is active. We’ll use it only for weather-based recommendations and
            local style insights.
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(event) => setAcceptTerms(event.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-rose-500 focus:ring-rose-500"
          />

          <span className="text-sm leading-6 text-slate-700">
            I agree to the <span className="font-medium text-slate-900">Terms & Conditions</span> and the
            Vestiarium EULA. I understand that my data is used to personalize wardrobe,
            fragrance, and styling recommendations.
          </span>
        </label>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
};

function Field({ label, htmlFor, children, className = "" }: FieldProps) {
  return (
    <label htmlFor={htmlFor} className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
