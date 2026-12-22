import Index from "../components/home/Index";
import type { Metadata } from "next";
import { getHomeMetadata, getHomePageData } from "@/app/lib/homePageData";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomeMetadata();
  const metadataTitle = data?.metaTitle || "Microlights";
  const metadataDescription =
    data?.metaDescription || "Microlights";  

  return {
    title: metadataTitle,
    description: metadataDescription, 
      alternates: {
      canonical: `/`,  
    },
    robots: {
      index: true,
      follow: true, 
    },
  };
}

export default async function Home() {
  const { home, types, projects } = await getHomePageData();
  return <Index homeData={home} typeData={{ data: types }} projectData={projects} />;
}

