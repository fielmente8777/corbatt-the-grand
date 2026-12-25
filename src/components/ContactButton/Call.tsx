"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { IoCall } from "react-icons/io5";

function Call({ callNumber }: { callNumber: string }) {
  const pathName = usePathname();
  
    if (pathName === "/thank-you/") {
      return null;
    }
  return (
    <div
      className="fixed z-20 bottom-9 left-[calc(50vw-40px)] md:bottom-10 md:left-3"
    >
      <Link
        href={`tel:${(callNumber || "+918958988800").replace(/\s+/g, "")}`}
        target="_blank"
        rel="noreferrer"
        className="h-12 w-[calc(50vw-64px)] md:w-12 rounded-full flex items-center justify-center gap-2 shadow-lg bg-blue-700 hover:bg-secondary/95 hover:shadow-2xl transition-all"
      >
        <IoCall size={24} color="white" aria-hidden="true" />
        <span className="font-semibold text-white md:sr-only">Call</span>
      </Link>
    </div>
  );
}

export default Call;
