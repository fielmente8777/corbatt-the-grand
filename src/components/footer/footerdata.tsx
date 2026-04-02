import { contact } from "@/utils/constent";
import { FillCallIcon, FillLocationIcon, FillMailIcon } from "@/utils/icons";

interface FooterData {
  logo: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  lists: {
    title?: string;
    links: {
      title?: string;
      icon: React.ReactNode;
      label: string;
      href: string;
      label2?: string;
      href2?: string;
    }[];
  }[];
}

export const footerData: FooterData = {
  logo: "/footer_logo.png",
  description:
    "Inspired by Corbett National Park, Corbett The Grand is a luxury retreat rooted in Kumaon’s culture, set amid paddy fields and orchards.",
  cta: {
    label: "Book Now",
    href: contact.WhatsappCta,
  },
  lists: [
    {
      title: "Contact US",
      links: [
        {
          icon: <FillLocationIcon />,
          label: contact.address,
          href: contact.addressLink,
        },
        {
          title: "Call: ",
          icon: <FillCallIcon />,
          label: contact.phone[0],
          href: "tel:" + contact.phone[0],
          label2: contact.phone[1],
          href2: "tel:" + contact.phone[1],
        },

        {
          title: "Email: ",
          icon: <FillMailIcon />,
          label: contact.email,
          href: "mailto:" + contact.email,
        },
        {
          title: "Email: ",
          icon: <FillMailIcon />,
          label: contact.email2,
          href: "mailto:" + contact.email2,
        },
      ],
    },
  ],
};
