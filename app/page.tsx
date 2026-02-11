import Link from "next/link";

export default async function Home() {
  // Fetch featured events
  let featuredEvents = [];
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'}/api/events?status=approved`, {
      next: { revalidate: 300 }, // Revalidate every 5 minutes
    });
    if (response.ok) {
      const events = await response.json();
      featuredEvents = events.slice(0, 3); // Get top 3 events
    }
  } catch (error) {
    console.error('Error fetching events:', error);
  }

  return (
    <>
      {/* Hero Section */}
      <div className="z-10 w-full max-w-6xl px-5 xl:px-0">
        <div className="text-center mb-16">
          <h1
            className="animate-fade-up bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-center font-display text-5xl font-bold tracking-[-0.02em] text-transparent opacity-0 drop-shadow-sm [text-wrap:balance] md:text-7xl md:leading-[5rem]"
            style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
          >
            Everyday Girl Club
          </h1>
          <p
            className="mt-6 animate-fade-up text-center text-gray-600 opacity-0 [text-wrap:balance] md:text-xl"
            style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
          >
            Connect, Create, and Celebrate Together ✨
          </p>
          <p
            className="mt-4 animate-fade-up text-center text-gray-500 opacity-0 max-w-2xl mx-auto"
            style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
          >
            Join Singapore's vibrant community of women supporting women. 
            Discover events, make friends, and create unforgettable memories.
          </p>
          <div
            className="mt-8 animate-fade-up opacity-0 flex flex-col sm:flex-row gap-4 justify-center"
            style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
          >
            <Link
              href="/events"
              className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Browse Events
            </Link>
            <Link
              href="/events/create"
              className="inline-block bg-white text-pink-600 border-2 border-pink-500 px-8 py-4 rounded-full font-semibold text-lg hover:bg-pink-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Create Event
            </Link>
          </div>
        </div>

        {/* Featured Events Section */}
        {featuredEvents.length > 0 && (
          <div
            className="animate-fade-up opacity-0 mt-20"
            style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
          >
            <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
              Featured Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredEvents.map((event: any) => (
                <Link key={event.id} href={`/events/${event.id}`}>
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer group">
                    {event.imageUrl ? (
                      <div className="h-48 bg-gradient-to-br from-pink-200 to-rose-200 overflow-hidden">
                        <img
                          src={event.imageUrl}
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center">
                        <span className="text-6xl">✨</span>
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        📅 {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                      <p className="text-gray-700 line-clamp-2">{event.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Features Section */}
        <div
          className="animate-fade-up opacity-0 mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-all">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Connect</h3>
            <p className="text-gray-600">
              Meet like-minded women and build lasting friendships in our supportive community.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-all">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Create</h3>
            <p className="text-gray-600">
              Host your own events and share your passions with the community.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-all">
            <div className="text-5xl mb-4">🌟</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Celebrate</h3>
            <p className="text-gray-600">
              Join exciting events and create unforgettable memories together.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
