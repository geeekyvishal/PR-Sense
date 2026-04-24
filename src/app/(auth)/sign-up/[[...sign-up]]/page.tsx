import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="relative">
        <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-primary to-primary/50 opacity-25 blur-lg" />
        <SignUp appearance={{ elements: { rootBox: "relative z-10" } }} />
      </div>
    </div>
  );
}
