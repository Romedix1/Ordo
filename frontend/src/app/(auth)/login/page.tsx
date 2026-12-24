import { LoginForm } from "@/app/(auth)/login/_components/login-form";
import { Suspense } from "react";

export default function Loginpage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
