"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
 
  return (
    <header className="relative z-50 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          aria-label="Prana Pictures home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/brand/prana-lotus.webp"
            alt=""
            width={1430}
            height={675}
            priority
            className="h-auto w-[62px] object-contain md:w-[100px]"
          />
          <Image
            src="/images/brand/prana-text.webp"
            alt="Prana Pictures"
            width={17040}
            height={2735}
            priority
            className="h-auto w-[145px] object-contain sm:w-[165px] md:w-[175px]"
          />
        </Link>

        <nav className="hidden items-center gap-4 min-[801px]:flex min-[950px]:gap-6 xl:gap-9">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={`relative py-7 text-xs transition-colors after:absolute after:bottom-4 after:left-0 after:h-[2px] after:w-full after:bg-[#e69a2d] hover:text-[#e69a2d] min-[950px]:text-sm ${isActive("/") ? "text-[#e69a2d] after:opacity-100" : "text-neutral-700 after:opacity-0"}`}
          >
            Home
          </Link>

          <Link
            href="/filmography"
            aria-current={isActive("/filmography") ? "page" : undefined}
            className={`relative py-7 text-xs transition-colors after:absolute after:bottom-4 after:left-0 after:h-[2px] after:w-full after:bg-[#e69a2d] hover:text-[#e69a2d] min-[950px]:text-sm ${isActive("/filmography") ? "text-[#e69a2d] after:opacity-100" : "text-neutral-700 after:opacity-0"}`}
          >
            Filmography
          </Link>

          {/* News navigation is temporarily hidden.
          <Link
            href="/news"
            aria-current={isActive("/news") ? "page" : undefined}
            className={`relative py-7 text-xs transition-colors after:absolute after:bottom-4 after:left-0 after:h-[2px] after:w-full after:bg-[#e69a2d] hover:text-[#e69a2d] min-[950px]:text-sm ${isActive("/news") ? "text-[#e69a2d] after:opacity-100" : "text-neutral-700 after:opacity-0"}`}
          >
            News
          </Link>
          */}

          <Link
            href="/about"
            aria-current={isActive("/about") ? "page" : undefined}
            className={`relative py-7 text-xs transition-colors after:absolute after:bottom-4 after:left-0 after:h-[2px] after:w-full after:bg-[#e69a2d] hover:text-[#e69a2d] min-[950px]:text-sm ${isActive("/about") ? "text-[#e69a2d] after:opacity-100" : "text-neutral-700 after:opacity-0"}`}
          >
            About
          </Link>

          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={`relative py-7 text-xs transition-colors after:absolute after:bottom-4 after:left-0 after:h-[2px] after:w-full after:bg-[#e69a2d] hover:text-[#e69a2d] min-[950px]:text-sm ${isActive("/contact") ? "text-[#e69a2d] after:opacity-100" : "text-neutral-700 after:opacity-0"}`}
          >
            Contact
          </Link>

          <Link
            href="/watch"
            className="bg-black px-3 py-3 text-xs whitespace-nowrap text-white transition-colors hover:bg-neutral-700 min-[950px]:px-4 min-[950px]:text-sm xl:px-6"
          >
            Watch our work
          </Link>
        </nav>

        <button
          type="button"
          className="min-[801px]:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="absolute left-0 top-20 flex w-full flex-col gap-5 border-b border-neutral-200 bg-white px-6 py-6 min-[801px]:hidden"
        >
          <Link href="/" onClick={() => setMenuOpen(false)} className={isActive("/") ? "font-medium text-[#d88b21]" : "text-neutral-700"}>
            Home
          </Link>

          <Link href="/filmography" onClick={() => setMenuOpen(false)} className={isActive("/filmography") ? "font-medium text-[#d88b21]" : "text-neutral-700"}>
            Filmography
          </Link>

          {/* News navigation is temporarily hidden.
          <Link href="/news" onClick={() => setMenuOpen(false)} className={isActive("/news") ? "font-medium text-[#d88b21]" : "text-neutral-700"}>
            News
          </Link>
          */}

          <Link href="/about" onClick={() => setMenuOpen(false)} className={isActive("/about") ? "font-medium text-[#d88b21]" : "text-neutral-700"}>
            About
          </Link>

          <Link href="/contact" onClick={() => setMenuOpen(false)} className={isActive("/contact") ? "font-medium text-[#d88b21]" : "text-neutral-700"}>
            Contact
          </Link>

          <Link
            href="/watch"
            onClick={() => setMenuOpen(false)}
            className="w-fit bg-neutral-900 px-6 py-3 text-white"
          >
            Watch our work
          </Link>
        </nav>
      )}
    </header>
  );
}
