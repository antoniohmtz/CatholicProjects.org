"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { loadMemberProfile, type MemberProfileRecord } from "./memberProfile";
import { portalDisplayName, readPortalProfile, type PortalProfileData } from "./portal";
import { writePortalAccessCookie } from "./portalAuth";
import { getSupabaseBrowser } from "./supabaseBrowser";

function profileFromUser(user: User | null): PortalProfileData {
  return readPortalProfile(user);
}

export function usePortalUser() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<PortalProfileData>(readPortalProfile(null));
  const [tableAvailable, setTableAvailable] = useState(true);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;

    const apply = async (next: User | null) => {
      if (!active) return;
      setUser(next);
      if (!next) {
        setProfile(readPortalProfile(null));
        setReady(true);
        return;
      }

      setProfile(profileFromUser(next));
      const loaded = await loadMemberProfile(supabase, next);
      if (!active) return;
      setProfile(loaded.profile);
      setTableAvailable(loaded.tableAvailable);
      setReady(true);
    };

    supabase.auth.getSession().then(({ data }) => {
      writePortalAccessCookie(data.session?.access_token ?? null);
      void apply(data.session?.user ?? null);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      writePortalAccessCookie(session?.access_token ?? null);
      void apply(session?.user ?? null);
    });

    const onProfile = () => {
      supabase.auth.getUser().then(({ data: next }) => {
        void apply(next.user ?? null);
      });
    };
    window.addEventListener("cp-portal-profile", onProfile);

    return () => {
      active = false;
      data.subscription.unsubscribe();
      window.removeEventListener("cp-portal-profile", onProfile);
    };
  }, []);

  const displayName = profile.full_name.trim() || portalDisplayName(user);

  return {
    user,
    ready,
    email: user?.email ?? "",
    displayName,
    profile: profile as MemberProfileRecord | PortalProfileData,
    tableAvailable,
  };
}

export function notifyPortalProfileUpdated() {
  window.dispatchEvent(new Event("cp-portal-profile"));
}
