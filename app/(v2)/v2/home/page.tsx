import Index from "@/app/components/v2/home/Index";
import type { Metadata } from "next";
import { getHomeMetadata, getHomePageData } from "@/app/lib/homePageData";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomeMetadata();
  const metadataTitle = data?.metaTitle || "Microlights";
  const metadataDescription = data?.metaDescription || "Microlights";

  return {
    title: metadataTitle,
    description: metadataDescription,
    alternates: {
      canonical: `/`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function HomeV2() {
  const { home, types, projects } = await getHomePageData();
  return <Index homeData={home} typeData={{ data: types }} projectData={{ data: projects }} />;
}
