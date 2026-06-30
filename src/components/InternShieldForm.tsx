"use client";

import { useState, useCallback } from "react";
import ProgressBar from "./ProgressBar";
import SlideTransition from "./SlideTransition";
import StepEmail from "./StepEmail";
import StepMessage from "./StepMessage";
import StepPlatform from "./StepPlatform";
import StepWhatsAppLink from "./StepWhatsAppLink";
import StepPayment from "./StepPayment";
import StepCompany from "./StepCompany";
import StepPromises from "./StepPromises";

const TOTAL = 7;

export interface FormData {
  email: string;
  message: string;
  platform: string;
  platform_other: string;
  has_whatsapp_link: string;
  has_payment_ask: string;
  company_yes: string;
  company_name: string;
  promises: string[];
  promise_other: string;
}

interface Props {
  onBack: () => void;
  onSubmitSuccess: () => void;
}

export default function InternShieldForm({ onBack, onSubmitSuccess }: Props) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    message: "",
    platform: "",
    platform_other: "",
    has_whatsapp_link: "",
    has_payment_ask: "",
    company_yes: "",
    company_name: "",
    promises: [],
    promise_other: "",
  });

  const update = useCallback((field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, TOTAL));
  }, []);

  const handleBack = useCallback(() => {
    if (step > 1) {
      setDirection(-1);
      setStep((s) => s - 1);
    } else {
      onBack();
    }
  }, [step, onBack]);

  const handleSubmit = useCallback(async () => {
    setSubmitting(true);
    try {
      const { platform_other, promise_other, ...body } = formData;
      if (body.platform === "other" && platform_other) body.platform = platform_other;
      if (promise_other) {
        const idx = body.promises.indexOf("other_promise");
        if (idx >= 0) body.promises[idx] = promise_other;
      }
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Submission failed");
      onSubmitSuccess();
    } catch (err) {
      console.error("Submit error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }, [formData, onSubmitSuccess]);

  const renderStep = () => {
    switch (step) {
      case 1:
        return <StepEmail value={formData.email} onUpdate={update} onNext={goNext} />;
      case 2:
        return <StepMessage value={formData.message} onUpdate={update} onNext={goNext} />;
      case 3:
        return <StepPlatform value={formData.platform} platformOther={formData.platform_other} onUpdate={update} onNext={goNext} />;
      case 4:
        return <StepWhatsAppLink value={formData.has_whatsapp_link} onUpdate={update} onNext={goNext} />;
      case 5:
        return <StepPayment value={formData.has_payment_ask} onUpdate={update} onNext={goNext} />;
      case 6:
        return <StepCompany mentioned={formData.company_yes} companyName={formData.company_name} onUpdate={update} onNext={goNext} />;
      case 7:
        return <StepPromises values={formData.promises} promiseOther={formData.promise_other} onUpdate={update} onNext={handleSubmit} isLast />;
      default:
        return null;
    }
  };

  return (
    <>
      <ProgressBar current={step} total={TOTAL} />
      <button
        type="button"
        onClick={handleBack}
        className="fixed top-4 left-4 z-[51] flex items-center gap-1.5 text-muted bg-transparent border-none rounded-lg px-2 py-2 cursor-pointer text-sm font-sans transition-colors hover:text-white hover:bg-surface"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back
      </button>
      <div className="min-h-screen flex items-center justify-center px-4 py-16">
        <SlideTransition step={step} direction={direction}>
          {renderStep()}
        </SlideTransition>
      </div>
    </>
  );
}
