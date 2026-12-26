"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CatholicSaintStoriesIndex() {
  const router = useRouter();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("lang");
    const stored = window.localStorage.getItem("cp-lang");
    const spanish = query === "es" || (query !== "en" && stored === "es");
    router.replace(spanish ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints");
  }, [router]);

  return (
    <main style={{ minHeight: "40vh", padding: "48px 24px", fontFamily: "Georgia, serif" }}>
      <p>Catholic Saint Stories</p>
    </main>
  );
}
