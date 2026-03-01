export const metadata = {
  title: 'About | The Romantic Druid',
  description: 'Learn about The Romantic Druid YouTube channel and its mission to explore biblical history and archaeology.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bark text-parchment py-20 texture-overlay relative">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">About</p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            The Story Behind the Channel
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="prose-custom space-y-6 text-bark/80 leading-relaxed">
          {/* =============================================
              TODO: Replace this placeholder text with your
              actual story and background!
              ============================================= */}
          <p className="text-lg">
            Welcome to <strong className="text-bark">The Romantic Druid</strong> — a YouTube channel
            dedicated to exploring the fascinating intersections of biblical history, archaeology,
            and the ancient world.
          </p>

          <p>
            The channel was born from a deep curiosity about the places and stories that have shaped
            human civilization. From the ancient ruins of the Near East to the sacred sites of the
            Mediterranean, each video is an invitation to see history not just as dates and facts,
            but as a living, breathing narrative.
          </p>

          <div className="divider-ornament">
            <span className="text-gold">✦</span>
          </div>

          <h2
            className="text-2xl font-bold text-bark"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            What Drives This Channel
          </h2>

          <p>
            There&apos;s something profoundly moving about standing in a place where people lived,
            worshipped, and built civilizations thousands of years ago. The Romantic Druid aims to
            capture that feeling — the romance of history — and share it with a community of
            like-minded explorers.
          </p>

          <p>
            Whether it&apos;s examining newly discovered archaeological evidence, walking through
            ancient cities, or diving deep into the context behind biblical narratives, every piece
            of content is crafted with care, curiosity, and respect for the subject matter.
          </p>

          <div className="divider-ornament">
            <span className="text-gold">✦</span>
          </div>

          <h2
            className="text-2xl font-bold text-bark"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Get Involved
          </h2>

          <p>
            This channel thrives on community. If you share a passion for biblical history, ancient
            archaeology, or just love a good deep-dive into the past, consider subscribing and
            joining the conversation in the comments.
          </p>

          <div className="mt-8">
            <a
              href="https://www.youtube.com/@TheRomanticDruid?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-moss text-cream px-6 py-3 rounded-md font-semibold hover:bg-moss-dark transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
