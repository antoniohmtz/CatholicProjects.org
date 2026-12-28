"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CatholicSaintStoriesIndex() {
  const router = useRouter();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("lang");
    router.replace(query === "es" ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints");
  }, [router]);

  return (
    <main style={{ minHeight: "40vh", padding: "48px 24px", fontFamily: "Georgia, serif" }}>
      <p>Catholic Saint Stories</p>
    </main>
  );
}
