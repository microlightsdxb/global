import IndustryDetailsPage from "@/app/components/v2/industry-details";
import { industryDetails } from "@/app/components/v2/industry-details/data";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug !== industryDetails.slug) {
    notFound();
  }

  return <IndustryDetailsPage />;
}
