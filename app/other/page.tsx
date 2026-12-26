"use client"; // Keep this if you plan to use hooks later

import { useEffect, useRef } from "react";
import type { Project } from "../data";
import Other from "../components/Other";
import Image from "next/image";
import Link from "next/link";

const contactLink = "whitespace-nowrap border-b border-border pb-0.5 text-sm text-link hover:border-foreground";

export default function OtherPage() {
  return (
    <main className="mx-auto max-w-[680px] px-4 py-14 sm:py-20 mb-5">
      {/* HEADER SECTION */}
      <header className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between mb-7">
        <div className="w-full">
          <div className="flex flex-wrap gap-6 mb-2">
            <Link href="/" className={contactLink}>
              home
            </Link>
            <Link href="/other" className={contactLink}>
             other
            </Link>
          </div>
        </div>
      </header>
      <Other/>
    </main>
  );
}