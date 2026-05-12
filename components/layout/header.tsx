"use client";

import Link from "next/link";
import ToggleTheme from "../theme/toggleTheme";
import { buttonVariants } from "../ui/button";

export function Header() {
  const navItems = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Create",
      href: "/post/create",
    },
  ];
  return (
    <div className="border-b bg-background sticky top-0 z-10">
      <div className="container mx-auto h-16 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold">NextDrizzle</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:block">{/* Search placeholder */}</div>
        </div>
        <div className="flex items-center gap-4">
          <ToggleTheme />

          <Link
            className={buttonVariants({ variant: "default" })}
            href="/auth/"
          >
            Login
          </Link>
          <Link
            className={buttonVariants({ variant: "outline" })}
            href="/auth/"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
