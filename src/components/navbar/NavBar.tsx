"use client";
import { contact } from "@/utils/constent";
import { FillCallIcon, FillLocationIcon } from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";
import { Container } from "../sectionComponants";
import { usePathname } from "next/navigation";
import { intentForPath, whatsappLink, telephoneLink } from "@/lib/contact-links";

const NavBar = () => {
  const pathname = usePathname();
  if (pathname === "/thank-you/") return null;
  return (
    <header className="bg-white max_screen_width py-4">
      <Container className="flex items-center justify-between w-full">
        <p className="inline-flex items-center gap-1 max-md:hidden">
          <FillLocationIcon />
          Ramnagar, Uttarakhand
        </p>
        <div className="md:w-43 w-40 relative aspect-[4/1.8] md:-ml-12">
          <Image src="/logo.png" alt="Corbett The Grand" fill sizes="172px" priority className="object-contain" />
        </div>

        <Link
          target="_blank"
          rel="noopener noreferrer"
          href={whatsappLink(intentForPath(pathname))}
          className="w-fit bg-secondary uppercase border border-secondary md:flex hidden items-center gap-2 text-white text-lg md:px-8 md:py-2 p-4 transition-all duration-300 ease-in-out hover:scale-95 rounded-md hover:shadow-lg"
        >
          {pathname === "/" ? (
            <span className="max-md:hidden">Book Now</span>
          ) : (
            <span className="max-md:hidden">INQUIRE NOW</span>
          )}
          <ArrowIcon />
        </Link>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          href={telephoneLink(intentForPath(pathname))}
          aria-label="Call Corbett The Grand"
          className="w-fit bg-secondary  border border-secondary md:hidden flex items-center gap-2 text-white text-lg md:px-8 md:py-2 p-4 transition-all duration-300 ease-in-out hover:scale-95 rounded-full hover:shadow-lg"
        >
          <FillCallIcon />
        </Link>
      </Container>
    </header>
  );
};

export default NavBar;

export const ArrowIcon = () => (
  <svg
    width={11}
    height={12}
    viewBox="0 0 11 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.7695 0.634306C11.0763 0.946722 11.0763 1.45326 10.7695 1.76567L1.86473 10.8323C1.5579 11.1447 1.06041 11.1447 0.753565 10.8323C0.446728 10.5199 0.446728 10.0134 0.753565 9.70103L9.65838 0.634306C9.9652 0.32189 10.4626 0.32189 10.7695 0.634306Z"
      fill="white"
    />
    <path
      d="M0 1.19999C0 0.75817 0.35178 0.399994 0.785714 0.399994H10.2143C10.6482 0.399994 11 0.75817 11 1.19999V10.8C11 11.2418 10.6482 11.6 10.2143 11.6C9.78034 11.6 9.42857 11.2418 9.42857 10.8V1.99999H0.785714C0.35178 1.99999 0 1.64182 0 1.19999Z"
      fill="white"
    />
  </svg>
);

