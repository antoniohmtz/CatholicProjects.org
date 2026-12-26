"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { portalDisplayName, readPortalProfile, type PortalProfileData } from "./portal";
import { getSupabaseBrowser } from "./supabaseBrowser";

export function usePortalUser() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;

    const apply = (next: User | null) => {
      if (!active) return;
      setUser(next);
      setReady(true);
    };

    supabase.auth.getSession().then(({ data }) => {
      apply(data.session?.user ?? null);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      apply(session?.user ?? null);
    });

    const onProfile = () => {
      supabase.auth.getUser().then(({ data: next }) => {
        apply(next.user ?? null);
      });
    };
    window.addEventListener("cp-portal-profile", onProfile);

    return () => {
      active = false;
      data.subscription.unsubscribe();
      window.removeEventListener("cp-portal-profile", onProfile);
    };
  }, []);

  const profile: PortalProfileData = readPortalProfile(user);

  return {
    user,
    ready,
    email: user?.email ?? "",
    displayName: portalDisplayName(user),
    profile,
  };
}

export function notifyPortalProfileUpdated() {
  window.dispatchEvent(new Event("cp-portal-profile"));
}
