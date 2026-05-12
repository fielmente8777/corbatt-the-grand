"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "../sectionComponants";
import { contactInfos, footerData, SocialLinks } from "./footerdata";
import LinkButton from "../buttons/LinkButton";
import LazyLoadedMap from "../map/LazyLoadedMap";
import AccordionLinks from "./AccordionLinks";
import { contact } from "@/utils/constent";

const Footer = () => {
  const pathName = usePathname();
  if (pathName === "/thank-you/") {
    return null;
  }

  return (
    <footer className="max_screen_width bg-primary">
      <Container>
        <div className="grid md:py-14 py-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 ">
          <div className=" flex flex-col gap-6 md:gap-8 md:max-w-65">
            <div
              className={`relative 
                  w-full aspect-4/1 md:aspect-[4/1.4] `}
            >
              <Image
                src={footerData.logo}
                alt="logo"
                fill
                sizes="100%"
                className="object-contain"
              />
            </div>

            <LinkButton
              href={footerData.cta.href}
              label={footerData.cta.label}
              className="bg-secondary text-white justify-center rounded-md border-none w-full max-md:mx-auto"
            />

            <ul className="flex gap-4 items-center justify-center">
              {SocialLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-secondary rounded-full flex items-center justify-center bg-[#0C150D] w-12 aspect-square text-white"
                  >
                    <span className="sr-only">{item.label}</span>
                    {item.icon}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {footerData.lists.map((list, index) => (
            <div
              className={`${index === 1 ? "lg:w-fit lg:ml-auto" : ""} flex flex-col gap-4 md:gap-6`}
              key={index}
            >
              <p
                className="md:text-[1.45rem] uppercase text-white font-primary text-3xl"
                dangerouslySetInnerHTML={{ __html: list.title ?? "" }}
              />

              <ul className={`flex flex-col gap-2`}>
                {list.links.map((item, suIndex) => (
                  <li
                    className={`flex gap-2 ${suIndex === 1 ? "flex-wrap" : ""}`}
                    key={suIndex}
                  >
                    <span
                      className={`mt-1 ${
                        index === 1
                          ? "text-white flex items-center justify-center rounded-sm bg-white w-10 aspect-square"
                          : "text-white inline-block"
                      }`}
                    >
                      {item.icon}
                      <span className="sr-only">{item.label}</span>
                    </span>

                    <Link
                      target="_blank"
                      rel="noopener noreferrer"
                      href={item.href}
                      className="flex gap-2"
                    >
                      <span
                        className={`${
                          index === 1
                            ? "text-white font-mont text-2xl my-auto"
                            : "md:text-lg text-white inline-block"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                    {item.label2 && <span className="text-white -ml-1">,</span>}
                    {item.label2 && item.href2 && (
                      <Link
                        target="_blank"
                        rel="noopener noreferrer"
                        href={item.href2}
                        className="flex gap-2"
                      >
                        <span
                          className={`${
                            index === 1
                              ? "text-white font-aboreto text-2xl my-auto"
                              : "md:text-lg text-white"
                          }`}
                        >
                          {item.label2}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
                {index === 0 && (
                  <LinkButton
                    href={contact.addressLink}
                    label="Get Direction"
                    arrowIcon={false}
                    directionIcon
                    className="bg-transparent text-white border-white justify-center rounded-md mt-6 w-fit max-md:mx-auto"
                  />
                )}
              </ul>
            </div>
          ))}
          {/* <div className="w-full md:rounded-3xl rounded-xl overflow-hidden max-md:aspect-4/3">
            <LazyLoadedMap src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d100729.01329684124!2d79.133263!3d29.32892!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390a6cc76e0718f7%3A0xc7e15c013bd3ea2!2sCorbett%20The%20Grand!5e1!3m2!1sen!2sin!4v1770714086529!5m2!1sen!2sin" />
          </div> */}
          <div className="">
            {contactInfos.map((list, index) => (
              <AccordionLinks key={index} {...list} />
            ))}
          </div>
        </div>
      </Container>
      <div className="bg-white h-0.5 w-full max_width" />
      <Container className="py-4 flex max-md:flex-col items-center gap-3.5 justify-between">
        <div className="md:flex max-md:space-x-2 text-center flex-wrap items-center justify-center gap-2 text-white md:text-lg">
          {" "}
          <span className="text-white">
            © {new Date().getFullYear()} Corbett The Grand
          </span>
          <span className="md:block hidden">|</span>
          <span className="text-white">All Rights Reserved</span>
          {/* <span className="md:block hidden">|</span> */}
        </div>
        <p className="text-white!">
          Powered by{" "}
          <Link
            href="https://www.fielmente.com/"
            className="font-bold"
            target="_blank"
          >
            Fielmente
          </Link>
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
