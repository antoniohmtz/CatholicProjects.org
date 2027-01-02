"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { Lang } from "../lib/useSiteLang";

type Props = {
  lang: Lang;
  variant?: "bar" | "sheet";
  onNavigate?: () => void;
};

export default function DeferredPortalAccount(props: Props) {
  const [Account, setAccount] = useState<ComponentType<Props> | null>(null);

  useEffect(() => {
    let active = true;
    const load = () => {
      import("./PortalAccount").then((mod) => {
        if (active) setAccount(() => mod.default);
      });
    };
    const onInteract = () => load();
    window.addEventListener("pointerdown", onInteract, { once: true });
    window.addEventListener("keydown", onInteract, { once: true });
    return () => {
      active = false;
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
    };
  }, []);

  if (!Account) {
    if (props.variant === "sheet") return null;
    return (
      <a className="cpn-portalLink" href={props.lang === "es" ? "/es/portal/login?next=/portal" : "/portal/login?next=/portal"}>
        {props.lang === "es" ? "Iniciar sesión" : "Sign In"}
      </a>
    );
  }
  return <Account {...props} />;
}
