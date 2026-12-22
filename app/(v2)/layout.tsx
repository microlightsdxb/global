import type { Metadata } from "next";
import { Parkinsans } from "next/font/google";
import "../globals.css";
import SmoothScroll from "../components/common/SmoothScroll";
import Footer from "../components/v2/common/Footer";
import { Toaster } from "@/components/ui/sonner";
import GoogleTagManager from "../components/common/GoogleTagManager";
import HeadInjector from "../components/common/HeadInjector";
import Header from "../components/v2/common/Header";
import FloatingContact from "../components/v2/common/FloatingContact";
import connectDB from "@/lib/mongodb";
import Tag from "@/models/Tags";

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

export const dynamic = "force-dynamic";

export default async function V2GroupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connectDB();
  const tag = (await Tag.findOne({}).select("headerScript").lean()) as {
    headerScript?: string;
  } | null;

  return (
    <>
      <body className={`${parkinSans.variable} antialiased`}>

        <HeadInjector html={tag?.headerScript || ""} />
        <SmoothScroll />
        <Header />
        {children}
        <Toaster />
        <Footer />
        <FloatingContact />
      </body>
    </>
  );
}

