import Link from 'next/link';

const featuredVideos = [
  {
    id: 'cafsWlMnqF8',
    title: 'Hidden Symbols in U.S. Currency',
    description: 'Uncovering the hidden meanings and ancient symbols embedded in American money.',
    category: 'Deep Dives',
    views: '10K+',
  },
  {
    id: '1mVmc9fwovQ',
    title: "JJ Hurtak's Torah at Uri Geller Museum",
    description: 'Exploring the fascinating connection between ancient texts and modern discoveries.',
    category: 'Biblical History',
    views: '4.8K+',
  },
  {
    id: 'VlqgV17KIlI',
    title: 'Time Is Like a Shishkabob... And Death Is Mercy to Eternal Suffering',
    description: 'A philosophical exploration of time, mortality, and meaning through an unexpected lens.',
    category: 'Philosophy',
    views: '3.5K+',
  },
];

const topics = [
  { icon: '🏛️', title: 'Biblical Archaeology', description: 'Unearthing the physical evidence of ancient texts and traditions.' },
  { icon: '📜', title: 'Ancient History', description: 'Stories from civilizations that shaped our world thousands of years ago.' },
  { icon: '🌍', title: 'Sacred Sites', description: 'Visiting and documenting historically preserved locations around the globe.' },
  { icon: '🔍', title: 'Deep Dives', description: 'In-depth explorations of fascinating topics often overlooked.' },
];

export default function HomePage() {
  return (
    <>
      {/* ============ HERO SECTION ============ */}
      <section className="relative bg-bark text-parchment overflow-hidden texture-overlay">
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-36 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-6 animate-fade-in">
            History &bull; Archaeology &bull; Discovery
          </p>
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-delay-1"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            The Romantic Druid
          </h1>
          <p className="text-lg md:text-xl text-parchment/70 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-delay-2">
            Exploring biblical history, archaeology, and the ancient world
            through a lens of wonder and reverence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-3">
            <a
              href="https://www.youtube.com/@TheRomanticDruid?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gold text-bark px-8 py-3 rounded-md font-semibold hover:bg-gold-light transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Watch on YouTube
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 border border-parchment/30 text-parchment px-8 py-3 rounded-md hover:bg-parchment/10 transition-colors duration-200"
            >
              Learn More
            </Link>
          </div>

          <div className="mt-8 animate-fade-in-delay-3">
            <span className="inline-flex items-center gap-2 text-parchment/50 text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
              152 subscribers &bull; 76 videos
            </span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60V30C360 0 1080 0 1440 30V60H0Z" fill="#FAF7F2"/>
          </svg>
        </div>
      </section>

      {/* ============ TOPICS SECTION ============ */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2
            className="text-3xl md:text-4xl font-bold text-bark mb-3"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            What You&apos;ll Discover
          </h2>
          <div className="divider-ornament max-w-xs mx-auto">
            <span className="text-gold text-lg">✦</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic, i) => (
            <div
              key={topic.title}
              className={`bg-parchment rounded-lg p-6 text-center hover-lift animate-fade-in-delay-${Math.min(i + 1, 3)}`}
            >
              <span className="text-4xl mb-4 block">{topic.icon}</span>
              <h3
                className="text-lg font-semibold text-bark mb-2"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {topic.title}
              </h3>
              <p className="text-sm text-stone leading-relaxed">{topic.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ FEATURED VIDEOS SECTION ============ */}
      <section className="bg-parchment py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold text-bark mb-3"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Most Popular Videos
            </h2>
            <div className="divider-ornament max-w-xs mx-auto">
              <span className="text-gold text-lg">✦</span>
            </div>
            <p className="text-stone mt-4">The videos the community loves most.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredVideos.map((video, index) => (
              <a
                key={index}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-cream rounded-lg overflow-hidden hover-lift"
              >
                <div className="aspect-video bg-bark/10 relative overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-bark/10 group-hover:bg-bark/20 transition-colors duration-300">
                    <div className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-bark ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-bark/80 text-parchment text-xs px-2 py-1 rounded">
                    {video.views} views
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs uppercase tracking-widest text-moss font-semibold">
                    {video.category}
                  </span>
                  <h3
                    className="text-lg font-semibold text-bark mt-1 mb-2 group-hover:text-moss transition-colors"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {video.title}
                  </h3>
                  <p className="text-sm text-stone leading-relaxed">{video.description}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/videos"
              className="inline-flex items-center gap-2 text-moss font-semibold hover:text-moss-dark transition-colors"
            >
              View All Videos
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-bark mb-4"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Join the Journey
        </h2>
        <p className="text-stone max-w-xl mx-auto mb-8 leading-relaxed">
          Subscribe to The Romantic Druid on YouTube and join our Discord community
          to connect with fellow history enthusiasts and explorers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://www.youtube.com/@TheRomanticDruid?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-moss text-cream px-8 py-3 rounded-md font-semibold hover:bg-moss-dark transition-colors duration-200 text-lg"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Subscribe
          </a>
          <a
            href="https://discord.gg/p4hP8Mw6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-bark/20 text-bark px-8 py-3 rounded-md font-semibold hover:bg-bark hover:text-cream transition-colors duration-200 text-lg"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            Join Discord
          </a>
        </div>
      </section>
    </>
  );
}