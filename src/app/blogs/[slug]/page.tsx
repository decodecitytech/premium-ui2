import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS } from "@/data/studio";
import { RollingArrowLink } from "@/components/ui/SplitSlantedButton";
import { CtaSection } from "@/components/home/CtaSection";

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main className="bg-[#f2f2f2]">
      <article className="pt-28 md:pt-44 pb-16 md:pb-24">
        <div className="vektor-container">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 lg:gap-20 items-start">
            {/* Sticky Left Rail */}
            <aside className="lg:sticky lg:top-28 flex flex-col justify-between gap-6 lg:gap-44">
              <RollingArrowLink
                href="/blog"
                label="BACK TO BLOG"
                theme="dark"
              />

              <div className="bg-white border border-[#ececec] rounded-[8px] p-4 flex items-center gap-3.5">
                <div className="relative w-11 h-11 rounded-[6px] overflow-hidden shrink-0">
                  <Image
                    src={post.author.image}
                    alt={post.author.name}
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-[15px] font-medium text-[#252424] leading-tight">
                    {post.author.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase text-[#717171] mt-1">
                    {post.author.role}
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Article Column */}
            <div className="max-w-[800px]">
              <div className="flex items-center gap-2.5 font-mono text-[13px] uppercase text-[#717171] mb-5">
                <span className="text-[#252424] font-medium">
                  {post.category}
                </span>
                <span className="w-1.5 h-1.5 bg-[#f84022]" />
                <span>{post.readTime}</span>
                <span className="w-1.5 h-1.5 bg-[#252424]/25" />
                <span>{post.date}</span>
              </div>

              <h1 className="text-[36px] sm:text-[44px] md:text-[48px] leading-[1.14] tracking-[-0.03em] font-medium text-[#252424] mb-10">
                {post.title}
              </h1>

              <div className="relative h-[320px] sm:h-[440px] rounded-[8px] overflow-hidden border border-[#ececec] mb-14 bg-[#161616]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
              </div>

              <p className="text-[20px] leading-[30px] text-[#252424] font-medium mb-12">
                {post.excerpt}
              </p>

              <div className="flex flex-col gap-10">
                {post.sections.map((sec) => (
                  <section key={sec.heading}>
                    <h2 className="text-[26px] sm:text-[28px] leading-[34px] font-medium tracking-[-0.02em] text-[#252424] mb-3">
                      {sec.heading}
                    </h2>
                    <p className="text-[17px] leading-[28px] text-[#717171]">
                      {sec.body}
                    </p>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Asymmetric Row */}
      <section className="py-20 border-t border-[#e2e2e2]">
        <div className="vektor-container">
          <h2 className="text-[34px] sm:text-[42px] font-medium tracking-[-0.02em] text-[#252424] text-center mb-12">
            Explore more blogs
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr_1fr] gap-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blogs/${item.slug}`}
                className="group bg-white border border-[#ececec] rounded-[8px] overflow-hidden flex flex-col"
              >
                <div className="relative h-[240px] overflow-hidden bg-[#161616]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5 border-t border-[#ececec]">
                  <div className="flex items-center gap-2 font-mono text-[12px] uppercase text-[#717171] mb-3">
                    <span className="text-[#252424]">{item.category}</span>
                    <span className="w-1.5 h-1.5 bg-[#f84022]" />
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#252424] group-hover:text-[#f84022] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
