"use client";

import { useLanguage } from "@/context/LanguageContext";

const STEPS = ["identity", "otp", "document", "details", "confirm"];

export default function StepIndicator({ currentStep }: { currentStep: number }) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-4">
      <div className="flex items-center justify-between">
        {STEPS.map((step, i) => (
          <div key={step} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  i < currentStep
                    ? "bg-navy-700 text-white"
                    : i === currentStep
                      ? "bg-gold-500 text-navy-900"
                      : "bg-gray-200 text-gray-400"
                }`}
              >
                {i < currentStep ? (
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`mt-1 text-[9px] font-medium leading-tight ${
                  i <= currentStep ? "text-navy-800" : "text-gray-400"
                }`}
              >
                {t(`step.${step}`)}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`mx-1 h-0.5 flex-1 rounded ${
                  i < currentStep ? "bg-navy-700" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
