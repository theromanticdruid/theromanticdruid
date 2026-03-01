import Link from 'next/link';

export const metadata = {
  title: 'Blog | The Romantic Druid',
  description: 'Articles and insights on biblical history, archaeology, and the ancient world.',
};

// ========================================
// TODO: Replace with your real blog posts!
// For a full blog, you could integrate a CMS like
// Sanity, Contentful, or use Markdown files with
// gray-matter + next-mdx-remote.
// ========================================
const blogPosts = [
  {
    slug: 'welcome-to-the-romantic-druid',
    title: 'Welcome to The Romantic Druid',
    date: 'February 28, 2026',
    excerpt: 'An introduction to this channel, its mission, and what you can expect as we explore the ancient world together.',
    category: 'Announcements',
    readTime: '3 min read',
  },
  {
    slug: 'top-5-archaeological-discoveries-2025',
    title: 'Top 5 Archaeological Discoveries of 2025',
    date: 'Coming Soon',
    excerpt: 'A roundup of the most significant finds that are reshaping our understanding of the ancient world.',
    category: 'Archaeology',
    readTime: '7 min read',
  },
  {
    slug: 'why-historical-preservation-matters',
    title: 'Why Historical Preservation Matters',
    date: 'Coming Soon',
    excerpt: 'Exploring why protecting ancient sites is not just about the past — it\'s about our future.',
    category: 'Opinion',
    readTime: '5 min read',
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bark text-parchment py-20 texture-overlay relative">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Read</p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Blog
          </h1>
          <p className="text-parchment/60">
            Deeper dives, reflections, and stories from the ancient world.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-parchment rounded-lg p-8 hover-lift"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs uppercase tracking-widest text-moss font-semibold">
                  {post.category}
                </span>
                <span className="text-stone-light text-xs">•</span>
                <span className="text-xs text-stone">{post.date}</span>
                <span className="text-stone-light text-xs">•</span>
                <span className="text-xs text-stone">{post.readTime}</span>
              </div>
              <h2
                className="text-2xl font-bold text-bark mb-3 hover:text-moss transition-colors cursor-pointer"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {post.title}
              </h2>
              <p className="text-stone leading-relaxed mb-4">{post.excerpt}</p>
              {post.date !== 'Coming Soon' && (
                <span className="text-moss font-semibold text-sm inline-flex items-center gap-1 cursor-pointer hover:text-moss-dark transition-colors">
                  Read More
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                  </svg>
                </span>
              )}
            </article>
          ))}
        </div>

        {/* Future: pagination or load more */}
        <div className="text-center mt-12 text-stone text-sm">
          <p>More articles coming soon. Stay tuned!</p>
        </div>
      </section>
    </>
  );
}
