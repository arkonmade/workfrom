"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { assets } from "@/lib/data";
import { TbSearch } from "react-icons/tb";

const username = "Victor Iwm.";

export default function Header() {
  const pathname = usePathname();

  return (
    <header>
      <div className="header">
        <div className="container">
          <div className="content">
            <Link href="/" className="logo">
              <Image
                src={assets.brand.logowhite}
                alt="WorkFrom Kigali"
                width={120}
                height={32}
                priority
              />
            </Link>
            <nav className="bar" aria-label="Main navigation">
              <Link href="/spots" aria-label="Search spots">
                <button type="button" aria-label="Search">
                  <span>
                    <TbSearch />
                  </span>
                </button>
              </Link>
              <div className="avatar">
                <Image
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=8c8c8c&color=fff`}
                  alt={username}
                  width={38}
                  height={38}
                  crossOrigin="anonymous"
                />
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
