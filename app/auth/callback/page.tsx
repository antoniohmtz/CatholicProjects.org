import AuthCallback from "./AuthCallback";

export const metadata = {
  title: { absolute: "Sign In | Catholic Projects" },
  robots: { index: false, follow: false },
};

export default function AuthCallbackPage() {
  return <AuthCallback />;
}
