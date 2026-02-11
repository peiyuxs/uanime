import { NextResponse } from 'next/server';
import { writeFile, readFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const EVENTS_FILE = path.join(DATA_DIR, 'events.json');

// Ensure data directory exists
async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
}

// Read events from file
async function readEvents() {
  try {
    await ensureDataDir();
    if (existsSync(EVENTS_FILE)) {
      const data = await readFile(EVENTS_FILE, 'utf-8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error reading events:', error);
    return [];
  }
}

// Write events to file
async function writeEvents(events: any[]) {
  try {
    await ensureDataDir();
    await writeFile(EVENTS_FILE, JSON.stringify(events, null, 2));
  } catch (error) {
    console.error('Error writing events:', error);
    throw error;
  }
}

// GET - Retrieve all events or filtered by status
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    let events = await readEvents();
    
    // Filter by status if provided
    if (status) {
      events = events.filter((event: any) => event.status === status);
    }
    
    // Sort by date (newest first)
    events.sort((a: any, b: any) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateB - dateA;
    });
    
    return NextResponse.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

// POST - Create a new event
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const events = await readEvents();
    
    const newEvent = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date().toISOString(),
      status: body.status || 'pending',
    };
    
    events.push(newEvent);
    await writeEvents(events);
    
    return NextResponse.json(newEvent, { status: 201 });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    );
  }
}

// PATCH - Update an event (for admin approval/rejection)
export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();
    
    if (!id) {
      return NextResponse.json(
        { error: 'Event ID is required' },
        { status: 400 }
      );
    }
    
    const events = await readEvents();
    const eventIndex = events.findIndex((e: any) => e.id === id);
    
    if (eventIndex === -1) {
      return NextResponse.json(
        { error: 'Event not found' },
        { status: 404 }
      );
    }
    
    events[eventIndex] = {
      ...events[eventIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };
    
    await writeEvents(events);
    
    return NextResponse.json(events[eventIndex]);
  } catch (error) {
    console.error('Error updating event:', error);
    return NextResponse.json(
      { error: 'Failed to update event' },
      { status: 500 }
    );
  }
}

// DELETE - Delete an event
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Event ID is required' },
        { status: 400 }
      );
    }
    
    const events = await readEvents();
    const filteredEvents = events.filter((e: any) => e.id !== id);
    
    if (events.length === filteredEvents.length) {
      return NextResponse.json(
        { error: 'Event not found' },
        { status: 404 }
      );
    }
    
    await writeEvents(filteredEvents);
    
    return NextResponse.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    return NextResponse.json(
      { error: 'Failed to delete event' },
      { status: 500 }
    );
  }
}
