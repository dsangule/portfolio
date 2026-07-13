"use client";

import Link from "next/link";

const links = [
  { label: "Work",       href: "/#projects"   },
  { label: "Skills",     href: "/#skills"     },
  { label: "Background", href: "/#experience" },
  { label: "Writing",    href: "/articles"    },
  { label: "Contact",    href: "/#contact"    },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center px-6 py-4">
        <Link
          href="/"
          className="shrink-0 font-mono text-sm font-semibold uppercase tracking-widest text-neutral-100 transition-colors duration-200 hover:text-violet-400"
        >
          DS
        </Link>
        <div className="ml-auto flex flex-nowrap gap-x-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap px-3 py-2 font-mono text-xs uppercase tracking-wide text-neutral-600 transition-colors duration-200 hover:text-neutral-200"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
