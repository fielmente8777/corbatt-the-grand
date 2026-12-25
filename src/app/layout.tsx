import Call from "@/components/ContactButton/Call";
import Whatsapp from "@/components/ContactButton/WhatsApp";
import Footer from "@/components/footer/Footer";
import NavBar from "@/components/navbar/NavBar";
import { WebProvider } from "@/context-api/WebContext";
import { contact } from "@/utils/constent";
import type { Metadata } from "next";
import { Aboreto, Montserrat } from "next/font/google";

import Script from "next/script";
import "./globals.css";
import "./style.scss";

// const rozha = Rozha_One({
//   subsets: ["latin"],
//   variable: "--font-rozha",
//   weight: ["400"],
// });

// const poppins = Poppins({
//   subsets: ["latin"],
//   variable: "--font-poppins",
//   weight: ["400", "500", "600", "700"],
// });

const aboreto = Aboreto({
  variable: "--font-aboreto",
  weight: "400",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Corbett The Grand | Luxury Resort in Ramnagar, Uttarakhand",
  description:
    "Experience luxury at Corbett The Grand, a premium resort in Ramnagar, Uttarakhand. Plush cottages, spa, weddings & nature-inspired stays near Corbett.",
};

// re-check every hour so the New Year content comes off by itself after 1 January 2027
export const revalidate = 3600;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* <!-- Google Tag Manager --> */}
        <Script
          id="google-tag-manager"
          // was lazyOnload: on slow phones people tapped Call/WhatsApp before tracking had loaded
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KM848WKK');
          `,
          }}
        />
        {/* <!-- End Google Tag Manager - - > */}
      </head>
      <body
        className={`${aboreto.variable} ${montserrat.variable} scroll-smooth antialiased`}
        suppressHydrationWarning={true}
      >
        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KM848WKK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* <!-- End Google Tag Manager (noscript) - - >  */}

        <WebProvider>
          <NavBar />
          {children}
          <Footer />
          <Call callNumber={contact.phone[0]} />
          <Whatsapp />
        </WebProvider>
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zbn7uj90gz");`}
        </Script>
      </body>
      {/* <!-- Eazbot Script (Next.js) --> */}
      <Script id="chatbot-config" strategy="lazyOnload">
        {`
          window.eazbotConfig = {
            ndid: "a012ef6d-452e-4512-a3f1-ceb87f356bba",
            hid: "26723586",
          };
        `}
      </Script>
      <Script
        src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
        strategy="lazyOnload"
      />
    </html>
  );
}
