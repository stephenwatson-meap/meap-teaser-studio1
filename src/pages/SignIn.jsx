import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MeapLogo from "../components/MeapLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignIn() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignIn = (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    localStorage.setItem("demoUser", "Stephen Watson");
    setTimeout(() => navigate("/dashboard"), 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--meap-paper)" }}>
      <div className="w-[440px] bg-white border rounded-lg p-6" style={{ borderColor: "var(--meap-rule)" }}>
        <div className="flex flex-col items-center mb-8">
          <MeapLogo size="lg" className="items-center" />
          <p className="text-xs mt-3" style={{ color: "var(--meap-mute)" }}>
            Corporate Finance · M&A Advisory · Transaction Advisory · Valuations
          </p>
        </div>

        <h2 className="text-2xl font-semibold mb-6" style={{ color: "var(--meap-navy)" }}>
          Sign in to Teaser Studio
        </h2>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <Label className="text-[13px] font-medium mb-1.5 block">Email</Label>
            <Input
              type="email"
              placeholder="name@me-advisorypartners.com"
              className="bg-white rounded-md"
              style={{ borderColor: "var(--meap-rule)" }}
            />
          </div>
          <div>
            <Label className="text-[13px] font-medium mb-1.5 block">Password</Label>
            <Input
              type="password"
              placeholder="••••••••"
              className="bg-white rounded-md"
              style={{ borderColor: "var(--meap-rule)" }}
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full text-white rounded"
            style={{ backgroundColor: "var(--meap-navy)" }}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in…
              </div>
            ) : (
              "Sign in"
            )}
          </Button>
        </form>

        <p className="text-xs italic text-center mt-3" style={{ color: "var(--meap-mute)" }}>
          Demo: any credentials will sign you in.
        </p>

        <div className="mt-4">
          <Button
            variant="outline"
            className="w-full rounded"
            style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }}
            onClick={handleSignIn}
          >
            Continue with Google
          </Button>
        </div>
      </div>
    </div>
  );
}