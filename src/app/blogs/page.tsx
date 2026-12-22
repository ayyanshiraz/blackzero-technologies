import type { Metadata } from "next";
import BlogsClient from "../../components/BlogsClient";
import { BLOG_POSTS } from "../../data/blogs";


export const metadata: Metadata = {
  title: "Blogs & Engineering Insights | BlackZero Technologies",
  description:
    "Explore technical insights, enterprise ERP and CRM architecture guides, AI auditing workflows, and digital transformation strategies from BlackZero Technologies.",
  keywords: [
    "BlackZero Technologies blog",
    "Enterprise ERP guides",
    "Custom CRM architecture",
    "AI Auditor compliance",
    "AI software development",
  ],
  openGraph: {
    title: "Blogs & Engineering Insights | BlackZero Technologies",
    description:
      "Practical guides on custom ERP, CRM systems, AI automation, and enterprise software engineering.",
    url: "https://www.blackzero.org/blogs",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/blogs",
  },
};

export default function BlogsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "BlackZero Technologies Blog",
    description:
      "Enterprise software architecture, ERP, CRM, AI auditing, and optical diagnostics insights.",
    url: "https://www.blackzero.org/blogs",
    publisher: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      author: {
        "@type": "Person",
        name: post.author.name,
      },
      url: `https://www.blackzero.org/blogs/${post.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogsClient initialPosts={BLOG_POSTS} />
    </>
  );
}