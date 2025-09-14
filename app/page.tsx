import Hero from "@/components/Hero";
import PostsGrid from "@/components/PostsGrid";
import SectionHeading from "@/components/SectionHeading";
import { heroPost, posts } from "@/lib/posts";
import SubscribeSection from "@/components/SubscribeSection";
import SubNav from "@/components/SubNav";
import SeeAllLink from "@/components/SeeAllLink";

export default function Page() {
  return (
    <>
      <SubNav />
      <div className="mt-3 h-px w-full bg-border" />
      <Hero post={heroPost} />
      <SectionHeading title="Latest articles" rightSlot={<SeeAllLink/>} />
      <PostsGrid posts={posts} />
      <SubscribeSection />
    </>
  );
}
