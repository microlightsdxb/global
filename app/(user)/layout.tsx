
import type { Metadata } from "next";
import { Parkinsans } from "next/font/google"; // Import ParkinSans
import "../globals.css";
import "../(v2)/v2/v2.css";
import SmoothScroll from "../components/common/SmoothScroll";
import Header from "../components/common/Header";
import { HOME_NOTICE_EXPIRES_AT } from "../components/common/homeNoticeExpiry";
import Footer from "../components/common/Footer";
import FloatingContact from "../components/common/FloatingContact";
import { Toaster } from "@/components/ui/sonner"
import Script from 'next/script'

const parkinSans = Parkinsans({
  variable: "--font-parkin-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Project Title",
  description: "Your project description",
  icons: {
    icon: "/favicon.ico",
  },
};

export const dynamic = 'force-dynamic';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Script
        id="data-layer-init"
        dangerouslySetInnerHTML={{
          __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KS6RFWNV');
            `,
        }}
        strategy="afterInteractive"
      />
      <meta name="google-site-verification" content="LQa3Dbctxr8x55L9o0fNw6aURwCKHlA6oRBbjY0VWXE" />
      <body className={`${parkinSans.variable} antialiased`}>
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KS6RFWNV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}></iframe>
        </noscript>
        {/* <HeadInjector html={tagData.tag.headerScript} /> */}
        <SmoothScroll />
        <Header noticeActive={Date.now() < HOME_NOTICE_EXPIRES_AT} />
        {children}
        <Toaster />
        <Footer />
        <FloatingContact />
      </body>
    </>
  );
}
