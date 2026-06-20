"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useForm } from "@/context/FormContext";
import { getBugFlag } from "@/lib/flags";

export default function DetailsStep() {
  const { t } = useLanguage();
  const { formData, updateField, setCurrentStep } = useForm();
  const dateFormatBug = getBugFlag("DATE_FORMAT");
  const jargonBug = getBugFlag("JARGON");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateDob = (value: string): boolean => {
    if (!value.trim()) return false;
    const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!match) return false;
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    if (year < 1900 || year > 2010) return false;
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.dob.trim()) {
      newErrors.dob = t("details.dobRequired");
    } else if (!validateDob(formData.dob)) {
      newErrors.dob = dateFormatBug
        ? t("details.dobInvalid")
        : t("details.dobInvalid") + " — " + t("details.dobHint");
    }
    if (!formData.address.trim()) newErrors.address = t("details.addressRequired");
    if (!formData.maritalStatus) newErrors.marital = t("details.maritalRequired");
    if (!formData.citizenship) newErrors.citizenship = t("details.citizenshipRequired");
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setCurrentStep(4);
  };

  const title = jargonBug ? t("details.title.buggy") : t("details.title.fixed");

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-lg px-4 py-6">
      <h2 className="mb-6 text-xl font-bold text-navy-900">{title}</h2>

      <div className="mb-5">
        <label htmlFor="dob" className="mb-1.5 block text-sm font-semibold text-navy-800">
          {t("details.dobLabel")}
        </label>
        {!dateFormatBug && (
          <p className="mb-1.5 text-xs text-gray-500">{t("details.dobHint")}</p>
        )}
        <input
          id="dob"
          type="text"
          inputMode="numeric"
          value={formData.dob}
          onChange={(e) => updateField("dob", e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition-colors focus:border-navy-600 focus:ring-2 focus:ring-navy-200 ${
            errors.dob ? "border-red-500" : "border-gray-300"
          }`}
          placeholder={dateFormatBug ? "" : t("details.dobPlaceholder")}
        />
        {errors.dob && <p className="mt-1 text-xs text-red-600">{errors.dob}</p>}
      </div>

      <div className="mb-5">
        <label htmlFor="address" className="mb-1.5 block text-sm font-semibold text-navy-800">
          {jargonBug ? "Domicile Particulars" : t("details.addressLabel")}
        </label>
        <textarea
          id="address"
          rows={3}
          value={formData.address}
          onChange={(e) => updateField("address", e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition-colors focus:border-navy-600 focus:ring-2 focus:ring-navy-200 ${
            errors.address ? "border-red-500" : "border-gray-300"
          }`}
          placeholder={jargonBug ? "" : t("details.addressPlaceholder")}
        />
        {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
      </div>

      <div className="mb-5">
        <label htmlFor="marital" className="mb-1.5 block text-sm font-semibold text-navy-800">
          {t("details.maritalLabel")}
        </label>
        <select
          id="marital"
          value={formData.maritalStatus}
          onChange={(e) => updateField("maritalStatus", e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition-colors focus:border-navy-600 focus:ring-2 focus:ring-navy-200 ${
            errors.marital ? "border-red-500" : "border-gray-300"
          }`}
        >
          <option value="">—</option>
          <option value="single">{t("details.marital.single")}</option>
          <option value="married">{t("details.marital.married")}</option>
          <option value="divorced">{t("details.marital.divorced")}</option>
          <option value="widowed">{t("details.marital.widowed")}</option>
        </select>
        {errors.marital && <p className="mt-1 text-xs text-red-600">{errors.marital}</p>}
      </div>

      <div className="mb-8">
        <label htmlFor="citizenship" className="mb-1.5 block text-sm font-semibold text-navy-800">
          {jargonBug ? t("details.citizenshipLabel.buggy") : t("details.citizenshipLabel.fixed")}
        </label>
        <select
          id="citizenship"
          value={formData.citizenship}
          onChange={(e) => updateField("citizenship", e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition-colors focus:border-navy-600 focus:ring-2 focus:ring-navy-200 ${
            errors.citizenship ? "border-red-500" : "border-gray-300"
          }`}
        >
          <option value="">—</option>
          <option value="malaysian">{t("details.citizenship.malaysian")}</option>
          <option value="pr">{t("details.citizenship.pr")}</option>
        </select>
        {errors.citizenship && <p className="mt-1 text-xs text-red-600">{errors.citizenship}</p>}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-navy-800 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-700 active:bg-navy-900"
      >
        {t("details.continue")}
      </button>
    </form>
  );
}
