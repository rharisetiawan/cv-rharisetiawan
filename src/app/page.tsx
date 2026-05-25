import { HomeView } from "@/components/site/HomeView";
import { getContent } from "@/lib/content/storage";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();
  return <HomeView content={content} />;
}
