// src/app/page.tsx
import dynamic from "next/dynamic";

const SignInForm = dynamic(() => import("@/components/auth/SignInForm"), {
  ssr: true,
});

export default function LoginPage() {
  return (
    <div>
      <SignInForm />
    </div>
  );
}
