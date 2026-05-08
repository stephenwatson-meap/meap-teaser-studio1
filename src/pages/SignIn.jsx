import React, { useEffect } from "react";
import MeapLogo from "../components/MeapLogo";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const handleSignIn = () => {
    base44.auth.redirectToLogin(window.location.origin + "/dashboard");
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--meap-paper)" }}>
        <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: "var(--meap-rule)", borderTopColor: "var(--meap-navy)" }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--meap-paper)" }}>
      <div className="w-[440px] bg-white border rounded-lg p-8" style={{ borderColor: "var(--meap-rule)" }}>
        <div className="flex flex-col items-center mb-8">
          <MeapLogo size="lg" className="items-center" />
          <p className="text-xs mt-3" style={{ color: "var(--meap-mute)" }}>
            Corporate Finance · M&A Advisory · Transaction Advisory · Valuations
          </p>
        </div>

        <h2 className="text-2xl font-semibold mb-2" style={{ color: "var(--meap-navy)" }}>
          Sign in to Teaser Studio
        </h2>
        <p className="text-sm mb-6" style={{ color: "var(--meap-mute)" }}>
          Use your ME Advisory Partners account to continue.
        </p>

        <button
          onClick={handleSignIn}
          className="w-full py-2.5 rounded text-white font-medium text-sm transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--meap-navy)" }}
        >
          Sign in with Base44
        </button>
      </div>
    </div>
  );
}