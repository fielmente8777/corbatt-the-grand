"use client";
import { contact } from "@/utils/constent";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

function Whatsapp() {
  const pathName = usePathname();

  if (pathName === "/thank-you/") {
    return null;
  }
  return (
    <div className="fixed z-20 bottom-9 left-4 md:bottom-24 md:left-3">
      <Link
        href={pathName?.startsWith("/wedding") ? contact.WhatsappWeddingCta : contact.WhatsappCta}
        target="_blank"
        rel="noreferrer"
        className="h-12 w-[calc(50vw-64px)] md:w-12 rounded-full flex items-center justify-center gap-2 shadow-lg bg-green-700 md:bg-green-500 hover:bg-green-600 transition-all hover:shadow-2xl"
      >
        <FaWhatsapp size={26} color="white" aria-hidden="true" />
        <span className="font-semibold text-white md:sr-only">WhatsApp</span>
      </Link>
    </div>
  );
}

export default Whatsapp;
