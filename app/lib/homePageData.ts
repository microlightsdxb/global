import connectDB from "@/lib/mongodb";
import Home from "@/models/Home";
import ProductType from "@/models/ProductType";
import Project from "@/models/Project";

export async function getHomePageData() {
  await connectDB();
  const [home, types, projects] = await Promise.all([
    Home.findOne({}).lean(),
    ProductType.find().lean(),
    Project.find().lean(),
  ]);

  if (!home) {
    throw new Error("Home page data was not found in the database");
  }

  // The page passes these records to a client component.
  return JSON.parse(JSON.stringify({ home, types, projects }));
}

export async function getHomeMetadata() {
  await connectDB();
  return (await Home.findOne({}).select("metaTitle metaDescription").lean()) as {
    metaTitle?: string;
    metaDescription?: string;
  } | null;
}
