import Image from "next/image";
import Link from "next/link";
import logo from "../../public/brand/ankaa-logo.png";
import logoOnNavy from "../../public/brand/ankaa-logo-on-navy.png";

/** Official lockup, cut from the supplied artwork. See README > Brand assets to replace it. */
export function LogoLink({ onNavy = false, className }: { onNavy?: boolean; className?: string }) {
  return (
    <Link href="/" className="inline-block shrink-0 rounded-sm">
      <Image
        src={onNavy ? logoOnNavy : logo}
        alt="Ankaa Education home"
        sizes="220px"
        loading={onNavy ? "lazy" : "eager"}
        className={className}
      />
    </Link>
  );
}
