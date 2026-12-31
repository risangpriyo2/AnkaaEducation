import Image from "next/image";
import type { ReactNode } from "react";
import logo from "../../public/ankaa-logo.png";

export function Shell({ name, actions, children }: { name?: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="shell flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
          <Image src={logo} alt="Ankaa Education" sizes="160px" loading="eager" className="h-10 w-auto" />
          {name && <p className="font-semibold">{name}</p>}
          {actions}
        </div>
      </header>
      <main>{children}</main>
    </>
  );
}
