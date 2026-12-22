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
      images: post.coverImage ? [{ url: post.coverImage, alt: post.imgAltText }] : undefined,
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
    <main className="min-h-screen bg-white text-[#161513]">
      <style>{`
        .blog-rich-content h2,
        .blog-rich-content h3 {
          color: #001845;
          margin-top: 2rem;
          margin-bottom: 0.85rem;
          line-height: 1.25;
        }
        .blog-rich-content h4 {
          color: #001845;
          margin-top: 1.5rem;
          margin-bottom: 0.65rem;
        }
        .blog-rich-content p {
          color: #2a2a2a;
          font-size: 16.5px;
          line-height: 1.75;
        }
        .blog-rich-content a {
          color: #FF6B5B;
          font-weight: 600;
          text-decoration: none;
        }
        .blog-rich-content a:hover {
          color: #001845;
          text-decoration: underline;
        }
        .blog-rich-content table {
          border-collapse: collapse;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e5e5e5;
        }
        .blog-rich-content thead tr {
          background-color: #001845;
        }
        .blog-rich-content thead th {
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
        }
      `}</style>

      {/* ARTICLE BODY */}
      <article className="mx-auto max-w-[820px] px-6 pt-4 pb-16 sm:px-10 sm:pt-6 sm:pb-20">
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-full border border-[#e0e0e0] bg-[#f8f8f8] px-4 py-1.5 text-xs font-semibold text-[#001845] transition-colors hover:border-[#FF6B5B] hover:text-[#FF6B5B]"
          >
            <span>← Back to all articles</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#6f6f6f]">
            <span className="rounded-full bg-[#FF6B5B] px-3 py-1 font-mono uppercase tracking-wider text-white">
              {post.category}
            </span>
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-4 text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#001845] sm:text-[46px]">
            {post.title}
          </h1>

          <p className="mt-4 text-[17px] leading-[1.65] text-[#3a3a3a]">
            {post.excerpt}
          </p>

          <div className="mt-5 text-sm text-[#161513]">
            <span className="font-bold text-[#001845]">{post.author.name}</span>
            <span className="mx-2 text-[#cccccc]">|</span>
            <span className="text-[#6f6f6f]">{post.author.role}</span>
          </div>
        </div>

        <div className="mb-12 overflow-hidden rounded-2xl border border-[#e5e5e5] bg-[#001845] shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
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
      <section className="border-t border-[#e5e5e5] bg-[#f8f8f8] px-6 py-16 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-[28px] font-light text-[#161513] sm:text-[34px]">
              More Engineering & Product Articles
            </h2>
            <Link
              href="/blogs"
              className="text-sm font-semibold text-[#FF6B5B] hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#e5e5e5] bg-white shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
              >
                <Link
                  href={`/blogs/${item.slug}`}
                  className="relative block aspect-[1200/630] w-full overflow-hidden bg-[#001845]"
                >
                  <img
                    src={item.coverImage}
                    alt={item.imgAltText || item.title}
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF6B5B]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-[19px] font-semibold leading-[1.3] text-[#001845]">
                    <Link
                      href={`/blogs/${item.slug}`}
                      className="hover:text-[#FF6B5B]"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-[#3a3a3a]">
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