import AuthCallback from "./AuthCallback";

export const metadata = {
  title: "Parish Portal | CatholicProjects.org",
  robots: { index: false, follow: false },
};

export default function AuthCallbackPage() {
  return <AuthCallback />;
}
