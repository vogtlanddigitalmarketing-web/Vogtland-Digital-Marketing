import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <Image
            src="/VDM_Logo_01.svg"
            alt=""
            width={293}
            height={333}
            className="h-5 w-auto opacity-70"
          />
          &copy; {year} Vogtland Digital Marketing. Alle Rechte vorbehalten.
        </p>
        <nav className="flex flex-wrap gap-6">
          <Link href="/leistungen" className="hover:text-foreground">
            Leistungen
          </Link>
          <Link href="/ueber-mich" className="hover:text-foreground">
            Über mich
          </Link>
          <Link href="/kontakt" className="hover:text-foreground">
            Kontakt
          </Link>
          <Link href="/onboarding" className="hover:text-foreground">
            Kunden-Onboarding
          </Link>
        </nav>
      </div>
    </footer>
  );
}
