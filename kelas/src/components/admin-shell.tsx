import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/app/admin/actions";
import { Shell } from "./shell";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <Shell
      actions={
        <nav className="flex items-center gap-6 font-semibold [&_a,&_button]:inline-flex [&_a,&_button]:min-h-11 [&_a,&_button]:items-center">
          <Link href="/admin">Siswa</Link>
          <Link href="/admin/soal">Soal</Link>
          <form action={signOut}><button>Keluar</button></form>
        </nav>
      }
    >
      <div className="shell py-10">{children}</div>
    </Shell>
  );
}
