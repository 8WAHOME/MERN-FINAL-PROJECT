import React from "react";
import { SignIn } from "@clerk/clerk-react";
import { Navigate, useLocation } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

const BENEFITS = [
  "Save listings and message sellers instantly",
  "Sell or donate your own items for free",
  "Manage everything from one simple dashboard",
];

export default function Login() {
  const { isSignedIn } = useUser();
  const location = useLocation();

  // Get message from navigation state (passed from SSO callback)
  const message = location.state?.message;

  // If user is already signed in, redirect to home page
  if (isSignedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 bg-slate-50">
      {/* Brand panel (desktop only) */}
      <aside className="hidden lg:flex relative overflow-hidden flex-col justify-center bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 text-white px-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.18) 0, transparent 40%), radial-gradient(circle at 90% 80%, rgba(94,234,212,0.30) 0, transparent 45%)",
          }}
        />
        <div className="relative max-w-md">
          <h1 className="text-4xl font-extrabold tracking-tight leading-tight">
            Welcome back to
            <span className="block text-amber-300">RummageBazaar</span>
          </h1>
          <p className="mt-4 text-lg text-emerald-50/90 leading-relaxed">
            Sign in to pick up where you left off.
          </p>
          <ul className="mt-8 space-y-4">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-3 text-emerald-50">
                <CheckCircleIcon className="w-6 h-6 text-amber-300 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Form */}
      <main className="flex items-center justify-center py-12 px-4 sm:px-6">
        <div className="w-full max-w-md">
          <div className="text-center lg:text-left mb-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Sign in to your account
            </h2>
            <p className="mt-2 text-slate-500">Welcome back. Enter your details below.</p>
          </div>

          {message && (
            <div role="status" className="mb-6 p-4 bg-sky-50 border border-sky-200 rounded-xl">
              <p className="text-sm text-sky-800 text-center">{message}</p>
            </div>
          )}

          <SignIn
            routing="path"
            path="/sign-in"
            redirectUrl="/"
            signUpUrl="/sign-up"
            afterSignInUrl="/"
            afterSignUpUrl="/"
            appearance={{
              variables: { colorPrimary: "#059669", borderRadius: "0.75rem" },
              elements: {
                rootBox: "w-full",
                cardBox: "w-full shadow-none",
                card: "w-full shadow-none border border-slate-200 bg-white",
              },
            }}
          />
        </div>
      </main>
    </div>
  );
}
