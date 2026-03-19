import { Metadata } from "next";
import { PostPage, generatePostMetadata } from "@/app/_components/post-page";

const SLUG = "dynamic-routing";

export default function Page() {
  return <PostPage slug={SLUG} />;
}

export const metadata: Metadata = generatePostMetadata(SLUG);
