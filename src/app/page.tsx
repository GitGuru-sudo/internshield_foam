"use client";

import { useState } from "react";
import LandingPage from "@/components/LandingPage";
import StartPopup from "@/components/StartPopup";
import InternShieldForm from "@/components/InternShieldForm";
import ConfettiScreen from "@/components/ConfettiScreen";

type Screen = "landing" | "form" | "final";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [showPopup, setShowPopup] = useState(false);

  if (screen === "final") return <ConfettiScreen />;

  return (
    <>
      {screen === "landing" && (
        <>
          <LandingPage onHelp={() => setShowPopup(true)} />
          {showPopup && (
            <StartPopup
              onStart={() => { setShowPopup(false); setScreen("form"); }}
              onClose={() => setShowPopup(false)}
            />
          )}
        </>
      )}
      {screen === "form" && (
        <InternShieldForm
          onBack={() => setScreen("landing")}
          onSubmitSuccess={() => setScreen("final")}
        />
      )}
    </>
  );
}
