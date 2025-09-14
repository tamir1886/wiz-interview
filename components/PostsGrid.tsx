import PostCard from "./PostCard";
import { Post } from "../lib/posts";


export default function PostsGrid({ posts }: { posts: Post[] }) {
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(p => <PostCard key={p.id} post={p} />)}
        </section>
    );
}