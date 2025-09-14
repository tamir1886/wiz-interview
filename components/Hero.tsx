import Image from "next/image";
import { Post } from "@/lib/posts";

export default function Hero({ post }: { post: Post }) {
  return (
    <section className="mt-10 mb-12">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <div
          className="
            relative aspect-[16/9] w-full overflow-hidden
            rounded-[18px] border border-border shadow-sm
            lg:justify-self-start lg:max-w-[720px]
          "
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 56vw"
            className="object-cover"
          />
        </div>
        <div className="px-1 lg:pl-8">
          <h1
            className="
              mt-1
              text-ink
              leading-tight
              lg:text-[2.6rem] lg:font-normal lg:tracking-[-0.01em]
              xl:text-[2.8rem] xl:font-light xl:tracking-[-0.0125em] xl:leading-[1.1]
              xl:-translate-y-[0.1em]
            "
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            {post.title}
          </h1>
          <p className="mt-12 font-medium leading-[1.4] text-ink/80">
            {post.excerpt}
          </p>
          {post.author && (
            <p className="mt-[1.25em] text-[1.4rem] text-ink">
              {post.author}
              {post.date ? (
                <>
                  <span aria-hidden className="mx-2 text-ink/60">•</span>
                  <time dateTime={post.date} className="text-ink/70">
                    {new Date(post.date).toLocaleDateString()}
                  </time>
                </>
              ) : null}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
