"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useForm } from "@/context/FormContext";
import { getBugFlag } from "@/lib/flags";

export default function ConfirmStep() {
  const { t } = useLanguage();
  const { formData, setCurrentStep, submitted, setSubmitted, refNumber } = useForm();
  const tinyTap = getBugFlag("TINY_TAPTARGET");

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mb-2 text-xl font-bold text-navy-900">{t("confirm.success.title")}</h2>
        <p className="mb-4 text-sm text-gray-600">{t("confirm.success.message")}</p>
        <p className="mb-8 text-sm">
          <span className="text-gray-500">{t("confirm.success.ref")}:</span>{" "}
          <span className="font-mono font-bold text-navy-800">{refNumber}</span>
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setCurrentStep(0);
          }}
          className="w-full rounded-lg bg-navy-800 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-700"
        >
          {t("confirm.success.done")}
        </button>
      </div>
    );
  }

  const maritalMap: Record<string, string> = {
    single: t("details.marital.single"),
    married: t("details.marital.married"),
    divorced: t("details.marital.divorced"),
    widowed: t("details.marital.widowed"),
  };

  const citizenshipMap: Record<string, string> = {
    malaysian: t("details.citizenship.malaysian"),
    pr: t("details.citizenship.pr"),
  };

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-6">
      <h2 className="mb-2 text-xl font-bold text-navy-900">{t("confirm.title")}</h2>
      <p className="mb-6 text-sm text-gray-500">{t("confirm.subtitle")}</p>

      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-navy-600">
          {t("confirm.identitySection")}
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">{t("confirm.ic")}</span>
            <span className="font-medium">{formData.icNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t("confirm.name")}</span>
            <span className="font-medium">{formData.fullName}</span>
          </div>
        </div>
      </div>

      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-navy-600">
          {t("confirm.documentSection")}
        </h3>
        <div className="text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">MyKad</span>
            <span className="font-medium">{formData.documentName}</span>
          </div>
        </div>
      </div>

      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-4">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-navy-600">
          {t("confirm.detailsSection")}
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">{t("confirm.dob")}</span>
            <span className="font-medium">{formData.dob}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t("confirm.address")}</span>
            <span className="max-w-[60%] text-right font-medium">{formData.address}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t("confirm.marital")}</span>
            <span className="font-medium">{maritalMap[formData.maritalStatus] ?? formData.maritalStatus}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t("confirm.citizenship")}</span>
            <span className="font-medium">{citizenshipMap[formData.citizenship] ?? formData.citizenship}</span>
          </div>
        </div>
      </div>

      {tinyTap ? (
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCurrentStep(3)}
            className="text-xs text-gray-500 underline"
          >
            {t("confirm.back")}
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded bg-navy-800 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            style={{ height: "28px" }}
          >
            {t("confirm.submit")}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full rounded-lg bg-navy-800 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-700 active:bg-navy-900"
            style={{ minHeight: "48px" }}
          >
            {t("confirm.submit")}
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(3)}
            className="w-full rounded-lg border border-gray-300 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            style={{ minHeight: "48px" }}
          >
            {t("confirm.back")}
          </button>
        </div>
      )}
    </div>
  );
}
