"use client";

import { useState, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useForm } from "@/context/FormContext";
import { getBugFlag } from "@/lib/flags";

export default function DocumentStep() {
  const { t } = useLanguage();
  const { formData, updateField, setCurrentStep } = useForm();
  const offscreenCta = getBugFlag("OFFSCREEN_CTA");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      updateField("documentFile", file);
      updateField("documentName", file.name);
      setError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.documentFile) {
      setError(t("document.required"));
      return;
    }
    setCurrentStep(3);
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-lg px-4 py-6">
      <h2 className="mb-4 text-xl font-bold text-navy-900">{t("document.title")}</h2>
      <p className="mb-6 text-sm text-gray-600">{t("document.instruction")}</p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div
        onClick={() => fileInputRef.current?.click()}
        className="mb-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-10 transition-colors hover:border-navy-400 hover:bg-navy-50"
      >
        {formData.documentName ? (
          <>
            <svg className="mb-2 h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-medium text-green-700">{t("document.uploaded")}</p>
            <p className="mt-1 text-xs text-gray-500">{formData.documentName}</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="mt-2 text-xs font-medium text-navy-700 underline"
            >
              {t("document.change")}
            </button>
          </>
        ) : (
          <>
            <svg className="mb-3 h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <p className="text-sm font-medium text-navy-800">{t("document.upload")}</p>
          </>
        )}
      </div>

      {error && <p className="mb-4 text-xs text-red-600">{error}</p>}

      <div className={offscreenCta ? "mt-[60vh]" : ""}>
        {offscreenCta && <div className="h-4" />}
        <button
          type="submit"
          className="w-full rounded-lg bg-navy-800 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-700 active:bg-navy-900"
        >
          {t("document.continue")}
        </button>
      </div>
    </form>
  );
}
