import { Navbar } from "@/components/navbar";
import { Rodape } from "@/components/Rodape";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Rodape />
    </div>
  );
}
