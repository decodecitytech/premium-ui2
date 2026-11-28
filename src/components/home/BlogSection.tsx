"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/studio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitSlantedButton } from "@/components/ui/SplitSlantedButton";

function BlogCard({ post }: { post: BlogPost }) {
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHoverPos({ x, y, active: true });
  };

  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="group bg-white border border-[#ececec] rounded-[8px] overflow-hidden flex flex-col transition-colors hover:border-[#252424]/25"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverPos((prev) => ({ ...prev, active: false }))}
        className="relative h-[230px] md:h-[280px] overflow-hidden bg-[#161616]"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          quality={85}
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />

        <span className="md:hidden absolute bottom-3 right-3 z-10 px-3 py-1.5 rounded-full bg-[#f84022] text-white font-mono text-[11px] uppercase tracking-wider shadow">
          READ →
        </span>

        <span
          style={{
            left: `${hoverPos.x}%`,
            top: `${hoverPos.y}%`,
            transform: `translate(-50%, -50%) scale(${hoverPos.active ? 1 : 0})`,
          }}
          className="hidden md:inline-block pointer-events-none absolute z-10 px-4 py-2 rounded-full bg-[#f84022] text-white font-mono text-[12px] uppercase tracking-wider shadow-lg transition-transform duration-200 ease-out whitespace-nowrap"
        >
          READ MORE
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4 border-t border-[#ececec]">
        <div className="flex items-center gap-2.5 font-mono text-[13px] uppercase text-[#717171]">
          <span className="text-[#252424] font-medium">{post.category}</span>
          <span className="w-1.5 h-1.5 bg-[#f84022] shrink-0" />
          <span>{post.readTime}</span>
        </div>

        <h3 className="text-[20px] leading-[27px] font-medium tracking-[-0.02em] text-[#252424] group-hover:text-[#f84022] transition-colors">
          {post.title}
        </h3>
      </div>
    </Link>
  );
}

export function BlogSection() {
  const featuredPosts = BLOG_POSTS.filter((p) => p.featured);

  return (
    <section className="bg-[#f2f2f2] py-16 md:py-[120px]">
      <div className="vektor-container">
        <SectionHeader
          icon={<BookOpen className="w-4 h-4" />}
          caption="BLOG"
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-14">
          <h2 className="text-[30px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] max-w-[420px]">
            Ideas worth taking further every day
          </h2>

          <SplitSlantedButton
            href="/blog"
            label="VIEW ALL BLOG"
            variant="dark"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr_1fr] gap-2">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
