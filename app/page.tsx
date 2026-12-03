"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/en/");
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F7FAFD] text-[#133B63]">
      <div className="text-center space-y-3">
        <p className="text-sm font-bold tracking-widest uppercase text-[#155B9E]">
          Al-Urooba International
        </p>
        <p className="text-xs text-[#3E526A]">
          Redirecting to <a href="./en/" className="underline font-semibold">English</a> /{" "}
          <a href="./ar/" className="underline font-semibold">العربية</a>...
        </p>
      </div>
    </main>
  );
}
