import PortalLogin from "../../../portal/login/PortalLogin";

export const metadata = {
  title: { absolute: "Iniciar sesión | Catholic Projects" },
  description:
    "Inicia sesión o crea una cuenta gratis para hojas católicas para catequistas, parroquias y familias.",
  robots: { index: false, follow: false },
};

export default function SpanishPortalLoginPage() {
  return <PortalLogin />;
}
