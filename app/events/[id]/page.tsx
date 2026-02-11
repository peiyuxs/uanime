import React from 'react';
import { useRouter } from 'next/router';

const EventDetailsPage = () => {
  const router = useRouter();
  const { id } = router.query;

  // Placeholder data for event details
  const event = {
    id,
    title: 'Sample Event',
    date: '2026-02-14',
    description: 'This is a detailed description of the event.',
    location: 'Singapore',
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-4xl font-bold text-center text-pink-700 mb-8">{event.title}</h1>
      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        <p className="text-gray-600">Date: {event.date}</p>
        <p className="text-gray-600">Location: {event.location}</p>
        <p className="text-gray-800 mt-4">{event.description}</p>
      </div>
    </div>
  );
};

export default EventDetailsPage;