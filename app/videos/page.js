export const metadata = {
  title: 'Videos | The Romantic Druid',
  description: 'Watch The Romantic Druid videos exploring biblical history, archaeology, and the ancient world.',
};

const videos = [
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
    description: 'A philosophical exploration of time, mortality, and meaning.',
    category: 'Philosophy',
    views: '3.5K+',
  },
  {
    id: 'nhGBxVPwsBc',
    title: 'Masonic and Scientology Secrets',
    description: 'Examining the hidden connections and symbolism across secret societies.',
    category: 'Deep Dives',
    views: '3.4K+',
  },
  {
    id: 'qlrS5qBRAjM',
    title: 'Incarceration System Validating Negative Emotions',
    description: 'A thought-provoking look at how systems reinforce emotional patterns.',
    category: 'Philosophy',
    views: '95',
  },
  {
    id: 'Wv6rztQz6es',
    title: 'Old Test of the Mind (Testament) VS New Testament (Test of the Mind)',
    description: 'Breaking down the linguistic and spiritual layers behind these ancient texts.',
    category: 'Biblical History',
    views: '76',
  },
  {
    id: 'bzrvbwdNn5A',
    title: 'Serving Christ',
    description: 'Reflections on faith, service, and spiritual purpose.',
    category: 'Biblical History',
    views: '51',
  },
  {
    id: '6Wk3tgkiwl4',
    title: 'Size and Success',
    description: 'Exploring the relationship between scale, ambition, and achievement.',
    category: 'Philosophy',
    views: '40',
  },
  {
    id: '95pVlMvINak',
    title: 'America Is New JerUSAlem (Jersey Devils?)',
    description: 'A fascinating deep dive into hidden American etymology and symbolism.',
    category: 'Deep Dives',
    views: '37',
  },
  {
    id: 'JOxVljvRT9Q',
    title: 'Brief Overview of Some Research',
    description: "A broad look at the research behind the channel's explorations.",
    category: 'Deep Dives',
    views: '33',
  },
  {
    id: '14UsEaaa_7w',
    title: 'Psychology of Dress and Garments of Light',
    description: 'How clothing carries symbolic and spiritual meaning across cultures.',
    category: 'Philosophy',
    views: '32',
  },
  {
    id: 'Fwya6q_TW-g',
    title: 'Laurence of Arabia Echo at Wadi Rum',
    description: 'Experiencing the legendary acoustics and landscapes of Wadi Rum, Jordan.',
    category: 'Sacred Sites',
    views: '28',
  },
  {
    id: 'NnxaHc8Lt-M',
    title: 'Parables Are Parabolic',
    description: 'The mathematical and spiritual geometry hidden in biblical parables.',
    category: 'Biblical History',
    views: '27',
  },
  {
    id: 'WHLql1zMo34',
    title: 'Dome of the Rock from the Mount of Olives in Jerusalem',
    description: 'Stunning views and historical context from one of the holiest places on Earth.',
    category: 'Sacred Sites',
    views: '15',
  },
];

export default function VideosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bark text-parchment py-20 texture-overlay relative">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Watch</p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Videos
          </h1>
          <p className="text-parchment/60">
            76 videos exploring history, archaeology, philosophy, and the sacred.
          </p>
        </div>
      </section>

      {/* Video Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video, index) => (
            <div key={index} className="bg-parchment rounded-lg overflow-hidden hover-lift">
              <div className="aspect-video bg-bark/10">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs uppercase tracking-widest text-moss font-semibold">
                    {video.category}
                  </span>
                  <span className="text-xs text-stone">{video.views} views</span>
                </div>
                <h3
                  className="text-xl font-semibold text-bark mt-1 mb-2"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {video.title}
                </h3>
                <p className="text-sm text-stone leading-relaxed">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Link to YouTube for more */}
        <div className="text-center mt-14">
          <a
            href="https://www.youtube.com/@TheRomanticDruid/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-moss text-cream px-6 py-3 rounded-md font-semibold hover:bg-moss-dark transition-colors"
          >
            See All Videos on YouTube
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}