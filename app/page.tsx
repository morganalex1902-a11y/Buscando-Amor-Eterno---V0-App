"use client";

import { useState } from "react";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import SplashScreen from "@/components/auth/splash-screen";
import LoginPage from "@/components/auth/login-page";
import SignupPage from "@/components/auth/signup-page";
import MainApp from "@/components/main-app";

type AuthStep = "splash" | "login" | "signup";

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [authStep, setAuthStep] = useState<AuthStep>("splash");

  if (isAuthenticated) {
    return <MainApp />;
  }

  return (
    <>
      {authStep === "splash" && (
        <SplashScreen
          onGetStarted={() => setAuthStep("login")}
        />
      )}
      {authStep === "login" && (
        <LoginPage
          onSignupClick={() => setAuthStep("signup")}
        />
      )}
      {authStep === "signup" && (
        <SignupPage
          onLoginClick={() => setAuthStep("login")}
        />
      )}
    </>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
