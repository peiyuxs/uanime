'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  imageUrl?: string;
  capacity?: string;
  status: string;
  createdBy: string;
  createdByName: string;
}

export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchEvent();
    }
  }, [params.id]);

  const fetchEvent = async () => {
    try {
      const response = await fetch('/api/events');
      if (response.ok) {
        const events = await response.json();
        const foundEvent = events.find((e: Event) => e.id === params.id);
        setEvent(foundEvent || null);
      }
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading event...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Event Not Found</h1>
          <p className="text-gray-600 mb-8">The event you're looking for doesn't exist.</p>
          <Link
            href="/events"
            className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all"
          >
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/events"
          className="inline-flex items-center text-pink-600 hover:text-pink-700 mb-6 font-medium"
        >
          <span className="mr-2">←</span>
          Back to Events
        </Link>

        {/* Event Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Image */}
          {event.imageUrl ? (
            <div className="h-96 bg-gradient-to-br from-pink-200 to-rose-200 overflow-hidden">
              <img
                src={event.imageUrl}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-96 bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center">
              <span className="text-9xl">✨</span>
            </div>
          )}

          {/* Content */}
          <div className="p-8">
            {/* Category Badge */}
            <span className="inline-block px-4 py-2 bg-pink-100 text-pink-600 text-sm font-semibold rounded-full mb-4">
              {event.category}
            </span>

            <h1 className="text-4xl font-bold text-gray-800 mb-6">
              {event.title}
            </h1>

            {/* Event Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 p-6 bg-pink-50 rounded-xl">
              <div className="flex items-start">
                <span className="text-2xl mr-3">📅</span>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Date</p>
                  <p className="text-gray-800 font-semibold">
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <span className="text-2xl mr-3">🕐</span>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Time</p>
                  <p className="text-gray-800 font-semibold">{event.time}</p>
                </div>
              </div>

              <div className="flex items-start">
                <span className="text-2xl mr-3">📍</span>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Location</p>
                  <p className="text-gray-800 font-semibold">{event.location}</p>
                </div>
              </div>

              {event.capacity && (
                <div className="flex items-start">
                  <span className="text-2xl mr-3">👥</span>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Capacity</p>
                    <p className="text-gray-800 font-semibold">{event.capacity} people</p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">About This Event</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            {/* Organizer Info */}
            <div className="border-t border-gray-200 pt-6">
              <p className="text-sm text-gray-600">
                Organized by <span className="font-semibold text-gray-800">{event.createdByName}</span>
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 px-8 rounded-full font-semibold text-lg hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-105 shadow-lg">
                Register Interest
              </button>
              <p className="text-sm text-gray-500 text-center mt-3">
                Contact the organizer for registration details
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}