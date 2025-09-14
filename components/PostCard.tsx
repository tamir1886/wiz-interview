import Image from "next/image";
import { Post } from "../lib/posts";


export default function PostCard({ post }: { post: Post }) {
    return (
        <article className=" hover:-translate-y-0.5 transition ">
            <div className="relative h-48 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition mt-4">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw,33vw"
                    className="object-cover"
                    loading="lazy"
                />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink-900">{post.title}</h3>
            <p className="text-sm text-ink-500">{post.excerpt}</p>
        </article>
    );
}