import { Card } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-sm">
        <p className="font-display text-2xl">Family Island</p>
        <p className="text-ink-600 dark:text-mist-100/70 mt-1 text-sm">
          One small moment a day, shared together.
        </p>
        {/*
          Magic-link / OAuth form goes here in Phase 1 — deliberately left
          out of this scaffold since it needs a real Supabase project's
          redirect URLs configured to be testable, and a half-working auth
          form is worse than an honest placeholder.
        */}
        <p className="text-ink-600 dark:text-mist-100/70 mt-6 text-sm italic">
          Sign-in form goes here (Phase 1).
        </p>
      </Card>
    </main>
  );
}
