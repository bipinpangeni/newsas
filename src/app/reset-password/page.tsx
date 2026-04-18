"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return alert("No token found");

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });

      if (res.ok) {
        alert("Password updated successfully!");
        router.push("/login");
      } else {
        const data = await res.json();
        alert(data.error || "Failed to reset password");
      }
    } catch (error) {
      alert("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center font-body text-on-surface p-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(163, 166, 255, 0.05), transparent 25%)'
      }}></div>

      <div className="w-full max-w-md bg-surface-container/60 backdrop-blur-[24px] rounded-lg p-8 border border-outline-variant/15 relative z-10">
        <div className="text-center mb-8">
          <h1 className="font-headline font-bold text-2xl text-primary mb-2">Reset Password</h1>
          <p className="text-on-surface-variant text-sm">Enter your new secure password below.</p>
        </div>

        {!token ? (
          <div className="text-center text-error">
            <p>Invalid or missing token. Please request a new link.</p>
            <Link href="/login" className="text-primary hover:underline mt-4 block">Back to Login</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="sr-only" htmlFor="password">New Password</label>
              <input 
                className="w-full bg-surface-container-high text-on-surface border-none rounded-t-sm focus:ring-0 focus:bg-surface-container-highest focus:border-l-2 focus:border-l-primary transition-all p-3 text-sm placeholder-on-surface-variant" 
                id="password" 
                placeholder="New Password" 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button 
              className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-headline font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50"
              type="submit"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
