"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface FormData {
  icNumber: string;
  fullName: string;
  otp: string;
  documentFile: File | null;
  documentName: string;
  dob: string;
  address: string;
  maritalStatus: string;
  citizenship: string;
}

interface FormContextType {
  formData: FormData;
  updateField: <K extends keyof FormData>(key: K, value: FormData[K]) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  submitted: boolean;
  setSubmitted: (v: boolean) => void;
  refNumber: string;
}

const initialFormData: FormData = {
  icNumber: "",
  fullName: "",
  otp: "",
  documentFile: null,
  documentName: "",
  dob: "",
  address: "",
  maritalStatus: "",
  citizenship: "",
};

const FormContext = createContext<FormContextType>({
  formData: initialFormData,
  updateField: () => {},
  currentStep: 0,
  setCurrentStep: () => {},
  submitted: false,
  setSubmitted: () => {},
  refNumber: "",
});

export function FormProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [refNumber] = useState(
    () => "MRS-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase()
  );

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <FormContext.Provider
      value={{ formData, updateField, currentStep, setCurrentStep, submitted, setSubmitted, refNumber }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useForm() {
  return useContext(FormContext);
}
