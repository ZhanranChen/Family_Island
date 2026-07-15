import { NavBar } from "@/components/layout/nav-bar";
import { Card } from "@/components/ui/card";

export default function IslandPage() {
  return (
    <>
      <NavBar />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Card className="text-center">
          <p className="font-display text-xl">Your island is just starting.</p>
          <p className="text-ink-600 dark:text-mist-100/70 mt-2 text-sm">
            The illustrated, growing-over-time view lands in Phase 3 of the
            roadmap — this route exists now so navigation and layout are in
            place ahead of it.
          </p>
        </Card>
      </main>
    </>
  );
}
