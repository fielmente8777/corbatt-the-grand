import { contact } from "@/utils/constent";
import { FacebookIcon, FillCallIcon, FillLocationIcon, InstagramIcon, MailIcon, TwitterIcon } from "@/utils/icons";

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


export const SocialLinks = [
  {
    label: Object.keys(contact.socialMedia)[0],
    href: contact.socialMedia.facebook,
    icon: <FacebookIcon />,
  },
  {
    label: Object.keys(contact.socialMedia)[2],
    href: contact.socialMedia.instagram,
    icon: <InstagramIcon />,
  },
  // {
  //   label: Object.keys(contact.socialMedia)[4],
  //   href: contact.socialMedia.linkedin,
  //   icon: <LinkedinIcon />,
  // },
  {
    label: Object.keys(contact.socialMedia)[5],
    href: contact.socialMedia.twitter,
    icon: <TwitterIcon />,
  },
];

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
      title: "RESORT ADDRESS",
      links: [
        {
          icon: <FillLocationIcon />,
          label: contact.address,
          href: contact.addressLink,
        },
        // {
        //   title: "Call: ",
        //   icon: <FillFillCallIcon />,
        //   label: contact.phone[0],
        //   href: "tel:" + contact.phone[0],
        //   label2: contact.phone[1],
        //   href2: "tel:" + contact.phone[1],
        // },

        // {
        //   title: "Email: ",
        //   icon: <FillMailIcon />,
        //   label: contact.email,
        //   href: "mailto:" + contact.email,
        // },
        // {
        //   title: "Email: ",
        //   icon: <FillMailIcon />,
        //   label: contact.email2,
        //   href: "mailto:" + contact.email2,
        // },
      ],
    },
  ],
};



export interface ContactInfo {
  title: string;
  links: {
    label: string;
    href: string;
    label2?: string;
    href2?: string;
    icon: React.ReactNode;
  }[];
}

export const contactInfos: ContactInfo[] = [
  {
    title: "Individual Stays",
    links: [
      {
        label: contact.contactInfos.individualStays.phoneNumbers[0],
        href: "tel:" + contact.contactInfos.individualStays.phoneNumbers[0],
        label2: contact.contactInfos.individualStays.phoneNumbers[1],
        href2: "tel:" + contact.contactInfos.individualStays.phoneNumbers[1],
        icon: <FillCallIcon />,
      },
      {
        label: contact.contactInfos.individualStays.emails[0],
        href: "mailto:" + contact.contactInfos.individualStays.emails[0],
        label2: contact.contactInfos.individualStays.emails[1],
        href2: "mailto:" + contact.contactInfos.individualStays.emails[1],
        icon: <MailIcon />,
      },
    ],
  },
  {
    title: "Corporate",
    links: [
      {
        label: contact.contactInfos.corporate.phoneNumbers[0],
        href: "tel:" + contact.contactInfos.corporate.phoneNumbers[0],
        icon: <FillCallIcon />,
      },
      {
        label: contact.contactInfos.corporate.emails[0],
        href: "mailto:" + contact.contactInfos.corporate.emails[0],
        label2: contact.contactInfos.corporate.emails[1],
        href2: "mailto:" + contact.contactInfos.corporate.emails[1],
        icon: <MailIcon />,
      },
    ],
  },
  {
    title: "WEDDING",
    links: [
      {
        label: contact.contactInfos.wedding.phoneNumbers[0],
        href: "tel:" + contact.contactInfos.wedding.phoneNumbers[0],
        icon: <FillCallIcon />,
      },
      {
        label: contact.contactInfos.wedding.emails[0],
        href: "mailto:" + contact.contactInfos.wedding.emails[0],
        label2: contact.contactInfos.wedding.emails[1],
        href2: "mailto:" + contact.contactInfos.wedding.emails[1],
        icon: <MailIcon />,
      },
    ],
  },
];