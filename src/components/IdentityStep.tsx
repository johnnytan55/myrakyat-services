"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useForm } from "@/context/FormContext";
import { getBugFlag } from "@/lib/flags";

export default function IdentityStep() {
  const { t } = useLanguage();
  const { formData, updateField, setCurrentStep } = useForm();
  const labelAmbiguity = getBugFlag("LABEL_AMBIGUITY");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.icNumber.trim()) newErrors.ic = t("identity.icRequired");
    if (!formData.fullName.trim()) newErrors.name = t("identity.nameRequired");
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setCurrentStep(1);
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-lg px-4 py-6">
      <h2 className="mb-6 text-xl font-bold text-navy-900">{t("identity.title")}</h2>

      <div className="mb-5">
        <label htmlFor="icNumber" className="mb-1.5 block text-sm font-semibold text-navy-800">
          {labelAmbiguity ? t("identity.icLabel.buggy") : t("identity.icLabel.fixed")}
        </label>
        {!labelAmbiguity && (
          <p className="mb-1.5 text-xs text-gray-500">{t("identity.icHint")}</p>
        )}
        <input
          id="icNumber"
          type="text"
          inputMode="numeric"
          value={formData.icNumber}
          onChange={(e) => updateField("icNumber", e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition-colors focus:border-navy-600 focus:ring-2 focus:ring-navy-200 ${
            errors.ic ? "border-red-500" : "border-gray-300"
          }`}
          placeholder={labelAmbiguity ? "" : "123456-01-1234"}
        />
        {errors.ic && <p className="mt-1 text-xs text-red-600">{errors.ic}</p>}
      </div>

      <div className="mb-8">
        <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-navy-800">
          {t("identity.nameLabel")}
        </label>
        <input
          id="fullName"
          type="text"
          value={formData.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition-colors focus:border-navy-600 focus:ring-2 focus:ring-navy-200 ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
          placeholder={t("identity.namePlaceholder")}
        />
        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-navy-800 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-700 active:bg-navy-900"
      >
        {t("identity.continue")}
      </button>
    </form>
  );
}
