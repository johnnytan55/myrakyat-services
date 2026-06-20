"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useForm } from "@/context/FormContext";
import { getBugFlag } from "@/lib/flags";

const CORRECT_OTP = "123456";

export default function OTPStep() {
  const { t } = useLanguage();
  const { formData, updateField, setCurrentStep } = useForm();
  const lowContrast = getBugFlag("LOWCONTRAST_OTP");
  const noContext = getBugFlag("OTP_NO_CONTEXT");

  const [error, setError] = useState("");

  const maskedPhone = "+60 12-***-7890";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.otp.trim()) {
      setError(t("otp.required"));
      return;
    }
    if (formData.otp !== CORRECT_OTP) {
      setError(t("otp.invalid"));
      return;
    }
    setError("");
    setCurrentStep(2);
  };

  const otpTextColor = lowContrast ? "text-[#b8b8be]" : "text-navy-900";
  const resendColor = lowContrast ? "text-[#b8b8be]" : "text-navy-700 underline";
  const otpBorderColor = lowContrast ? "border-[#d8d8de]" : "border-gray-300";

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-lg px-4 py-6">
      <h2 className="mb-4 text-xl font-bold text-navy-900">{t("otp.title")}</h2>

      {!noContext && (
        <p className="mb-4 text-sm text-gray-600">
          {t("otp.context.fixed.prefix")} <span className="font-semibold">{maskedPhone}</span>
        </p>
      )}

      <div className="mb-5">
        <label htmlFor="otp" className={`mb-1.5 block text-sm font-semibold ${lowContrast ? "text-[#b8b8be]" : "text-navy-800"}`}>
          {t("otp.label")}
        </label>
        <input
          id="otp"
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={formData.otp}
          onChange={(e) => {
            updateField("otp", e.target.value.replace(/\D/g, ""));
            setError("");
          }}
          className={`w-full rounded-lg border px-4 py-3 text-center text-2xl tracking-[0.5em] outline-none transition-colors focus:ring-2 ${otpTextColor} ${otpBorderColor} ${
            lowContrast ? "focus:ring-[#d8d8de]" : "focus:border-navy-600 focus:ring-navy-200"
          }`}
          placeholder="------"
        />
        {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      </div>

      <div className="mb-8">
        <button
          type="button"
          className={`text-sm font-medium ${resendColor}`}
          onClick={() => {}}
        >
          {t("otp.resend")}
        </button>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-navy-800 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-700 active:bg-navy-900"
      >
        {t("otp.verify")}
      </button>
    </form>
  );
}
