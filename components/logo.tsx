import Link from "next/link";
import Image from "next/image";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`logo ${inverse ? "logo-inverse" : ""}`} href="/" aria-label="SafeFun home">
      <Image className="logo-image" src="/safefun-logo.png" alt="SafeFun" width={1265} height={1265} priority />
      <span className="logo-word">Safe<span>Fun</span></span>
    </Link>
  );
}
