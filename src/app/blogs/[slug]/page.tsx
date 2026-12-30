import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "../../../data/blogs";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | BlackZero Technologies",
    };
  }

  return {
    title: post.seoTitle || `${post.title} | BlackZero Technologies`,
    description: post.metaDescription || post.excerpt,
    keywords: post.seoKeywords,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.metaDescription || post.excerpt,
      url: `https://www.blackzero.org/blogs/${post.slug}`,
      siteName: "BlackZero Technologies",
      type: "article",
      images: post.coverImage
        ? [{ url: post.coverImage, alt: post.imgAltText }]
        : undefined,
    },
    alternates: {
      canonical: `https://www.blackzero.org/blogs/${post.slug}`,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(
    0,
    3
  );

  return (
    <main className="-mt-32 min-h-screen bg-[#F5F2ED] pt-32 text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .blog-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .blog-rich-content h2,
        .blog-rich-content h3 {
          color: #0B0A08;
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 0.85rem;
          line-height: 1.25;
        }
        .blog-rich-content h4 {
          color: #0B0A08;
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 0.65rem;
        }
        .blog-rich-content p {
          color: #0B0A08;
          opacity: 0.82;
          font-size: 16px;
          line-height: 1.75;
        }
        .blog-rich-content a {
          color: #A75D20;
          font-weight: 600;
          text-decoration: none;
        }
        .blog-rich-content a:hover,
        .blog-rich-content a:active {
          color: #E7A16D;
          text-decoration: underline;
        }
        .blog-rich-content table {
          border-collapse: collapse;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #F0D4BB;
          display: block;
          width: 100%;
          overflow-x: auto;
        }
        @media (min-width: 640px) {
          .blog-rich-content p {
            font-size: 16.5px;
          }
          .blog-rich-content table {
            display: table;
          }
        }
        .blog-rich-content thead tr {
          background-color: #2A1A10;
        }
        .blog-rich-content thead th {
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
        }
      `}</style>

      {/* ARTICLE BODY */}
      <article className="mx-auto max-w-[820px] px-4 pt-4 pb-12 sm:px-10 sm:pt-6 sm:pb-20">
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-full border border-[#F0D4BB] bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#0B0A08] transition-colors hover:border-[#A75D20] hover:text-[#A75D20] active:border-[#A75D20] active:text-[#A75D20]"
          >
            <span>← Back to all articles</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#0B0A08]/60">
            <span className="rounded-full bg-[#A75D20] px-3 py-1 font-mono uppercase tracking-wider text-white">
              {post.category}
            </span>
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="blog-heading-font mt-4 text-[28px] leading-[1.15] tracking-[-0.02em] text-[#0B0A08] sm:text-[46px]">
            {post.title}
          </h1>

          <p className="mt-4 text-[16px] leading-[1.65] text-[#0B0A08]/75 sm:text-[17px]">
            {post.excerpt}
          </p>

          <div className="mt-5 text-sm text-[#0B0A08]">
            <span className="font-bold text-[#0B0A08]">{post.author.name}</span>
            <span className="mx-2 text-[#F0D4BB]">|</span>
            <span className="text-[#0B0A08]/60">{post.author.role}</span>
          </div>
        </div>

        <div className="mb-10 overflow-hidden rounded-2xl border border-[#F0D4BB] bg-[#2A1A10] shadow-[0_12px_32px_rgba(11,10,8,0.08)] sm:mb-12">
          <img
            src={post.coverImage}
            alt={post.imgAltText || post.title}
            className="h-auto w-full object-contain"
          />
        </div>

        {/* FULL HTML CONTENT FROM src/data/blogs.ts */}
        <div
          className="blog-rich-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      {/* RELATED ARTICLES */}
      <section className="border-t border-[#F0D4BB] bg-[#FFFFFF] px-4 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-10">
            <h2 className="blog-heading-font text-[24px] text-[#0B0A08] sm:text-[34px]">
              More Engineering &amp; Product Articles
            </h2>
            <Link
              href="/blogs"
              className="shrink-0 whitespace-nowrap text-sm font-semibold text-[#A75D20] hover:underline active:underline"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-[#F0D4BB] bg-[#F5F2ED]/40 shadow-[0_10px_28px_rgba(11,10,8,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A75D20] active:-translate-y-1 active:border-[#A75D20]"
              >
                <Link
                  href={`/blogs/${item.slug}`}
                  className="relative block aspect-[1200/630] w-full overflow-hidden bg-[#2A1A10]"
                >
                  <img
                    src={item.coverImage}
                    alt={item.imgAltText || item.title}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105 group-active:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#A75D20]">
                    {item.category}
                  </span>
                  <h3 className="blog-heading-font mt-2 text-[19px] leading-[1.3] text-[#0B0A08]">
                    <Link
                      href={`/blogs/${item.slug}`}
                      className="transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-[#0B0A08]/75">
                    {item.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}