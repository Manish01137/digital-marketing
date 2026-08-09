import { Suspense } from "react";
import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Glowrithm Media Admin — Sign In",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bgprimary px-6">
      <div className="w-full max-w-sm">
        <h1 className="font-heading text-2xl font-bold text-textprimary">Glowrithm Media Admin</h1>
        <p className="mt-2 text-sm text-textsecondary">Sign in to manage site content.</p>
        <div className="mt-8">
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
