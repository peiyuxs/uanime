import React from 'react';
import Link from 'next/link';

const EventsPage = () => {
  const events = [
    {
      id: 1,
      title: 'Sample Event 1',
      date: '2026-02-14',
      description: 'A fun event for everyone!',
    },
    {
      id: 2,
      title: 'Sample Event 2',
      date: '2026-02-20',
      description: 'Another exciting event!',
    },
  ];

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-4xl font-bold text-center text-pink-700 mb-8">Upcoming Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold text-pink-600">{event.title}</h2>
            <p className="text-gray-600">{event.date}</p>
            <p className="text-gray-800 mt-2">{event.description}</p>
            <Link href={`/events/${event.id}`}>
              <a className="text-pink-500 hover:underline mt-4 inline-block">View Details</a>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsPage;