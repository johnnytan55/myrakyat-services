"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { FormProvider } from "@/context/FormContext";
import Header from "@/components/Header";
import StepIndicator from "@/components/StepIndicator";
import IdentityStep from "@/components/IdentityStep";
import OTPStep from "@/components/OTPStep";
import DocumentStep from "@/components/DocumentStep";
import DetailsStep from "@/components/DetailsStep";
import ConfirmStep from "@/components/ConfirmStep";
import { useForm } from "@/context/FormContext";

function StepRouter() {
  const { currentStep } = useForm();
  switch (currentStep) {
    case 0:
      return <IdentityStep />;
    case 1:
      return <OTPStep />;
    case 2:
      return <DocumentStep />;
    case 3:
      return <DetailsStep />;
    case 4:
      return <ConfirmStep />;
    default:
      return <IdentityStep />;
  }
}

function AppContent() {
  const { currentStep, submitted } = useForm();
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {!submitted && <StepIndicator currentStep={currentStep} />}
      <main className="flex-1">
        <StepRouter />
      </main>
      <footer className="py-4 text-center text-[10px] text-gray-400">
        MyRakyat Services &copy; 2026. Fictional demo portal.
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <FormProvider>
        <AppContent />
      </FormProvider>
    </LanguageProvider>
  );
}
