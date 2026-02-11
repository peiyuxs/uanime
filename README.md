# ✨ Everyday Girl Club Events Platform

<h3 align="center">Connect, Create, and Celebrate Together</h3>

<p align="center">
  A beautiful events platform built for the Everyday Girl Club community in Singapore
</p>

<p align="center">
  <a href="https://www.instagram.com/everyday.girl.club/">
    <img src="https://img.shields.io/badge/Instagram-@everyday.girl.club-E4405F?style=flat&logo=instagram&logoColor=white" alt="Everyday Girl Club Instagram" />
  </a>
</p>

<p align="center">
  <a href="#about"><strong>About</strong></a> ·
  <a href="#features"><strong>Features</strong></a> ·
  <a href="#getting-started"><strong>Getting Started</strong></a> ·
  <a href="#tech-stack"><strong>Tech Stack</strong></a> ·
  <a href="#deployment"><strong>Deployment</strong></a>
</p>

---

## About

The Everyday Girl Club Events Platform is a community-driven website designed to foster meaningful connections among women in their 20s in Singapore. In a fast-paced city where making genuine friendships can be challenging, this platform provides a safe, welcoming space for young women to discover events, create gatherings, and build lasting relationships.

### 🎯 Mission

To combat loneliness and encourage socialization by making it easy for women in their 20s to:
- **Discover** community events tailored to their interests
- **Connect** with like-minded individuals in a supportive environment
- **Create** their own events and bring people together
- **Celebrate** shared experiences and build meaningful friendships

Inspired by the [Everyday Girl Club Instagram community](https://www.instagram.com/everyday.girl.club/), this platform extends the digital connection into real-world meetups and experiences.

---

## Features

### 🏠 Landing Page
- **Beautiful Hero Section** with gradient pink/rose aesthetic
- **Featured Events** showcase displaying upcoming approved events
- **Call-to-Action Buttons** for quick access to browsing or creating events
- **Community Features** highlighting the Connect, Create, and Celebrate pillars

### 📅 Events Listing
- **Grid Display** of event cards with smooth hover animations
- **Search Functionality** to find events by title, description, or location
- **Category Filtering** (Meetup, Workshop, Social, Wellness, Food & Drinks, Other)
- **Responsive Design** that works beautifully on mobile and desktop
- **Real-time Updates** showing only approved events

### 📝 Event Details
- **Comprehensive Event Information** including date, time, location, and capacity
- **Organizer Details** showing who created the event
- **Visual Design** with support for event images or default gradient backgrounds
- **Register Interest** functionality to connect with organizers

### ✍️ Event Creation
- **User-Friendly Form** with all essential event fields
- **Category Selection** to help attendees discover relevant events
- **Image URL Support** for adding visual appeal to events
- **Authentication Integration** automatically captures creator information
- **Approval Workflow** ensures quality control through admin review

### 👩‍💼 Admin Dashboard
- **Statistics Overview** showing total, pending, approved, and rejected events
- **Event Management Table** with filtering by status
- **Quick Actions** to approve, reject, or delete events
- **Detailed Event View** for thorough review before approval
- **Status Tracking** with visual badges for easy identification

### 🎨 Design & Aesthetics
- **Pastel Pink & Rose Theme** inspired by the Everyday Girl Club brand
- **Smooth Animations** enhancing user experience without overwhelming
- **Emoji Accents** (✨, 📅, 📍, 👥) adding personality and visual interest
- **Rounded Corners & Soft Shadows** creating a friendly, approachable feel
- **Gradient Backgrounds** throughout for visual cohesion

### 🔐 User Authentication
- **Clerk Integration** for secure, hassle-free authentication
- **Social Sign-In** options for convenience
- **User Profiles** accessible via the navigation bar
- **Protected Routes** ensuring only authenticated users can create events

---

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager
- A Clerk account for authentication ([Sign up here](https://clerk.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd uanime
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory and add:
   ```bash
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   
   # Optional: Set base URL for production
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

   Get your Clerk keys from the [Clerk Dashboard](https://dashboard.clerk.com).

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### First Steps

1. **Sign in** using the authentication button in the top right
2. **Browse events** at `/events` to see what's happening
3. **Create your first event** by clicking "Create Event"
4. **Access admin dashboard** at `/admin` to manage event submissions

---

## Forking & Customization

This platform is designed to be easily adaptable for other communities. Here's how to customize it for your needs:

### 1. Update Branding

**Colors** - Modify the Tailwind classes throughout the app:
- Current: `pink-500`, `rose-500`, `pink-600`
- Change in: `app/globals.css`, component files, and `tailwind.config.js`

**Logo & Name** - Update in:
- `components/layout/navbar.tsx` - Change "Everyday Girl Club" text and emoji
- `app/layout.tsx` - Update metadata title and description
- `components/layout/footer.tsx` - Update footer branding

### 2. Customize Event Categories

Edit the categories array in `app/events/page.tsx`:
```typescript
const categories = ['all', 'meetup', 'workshop', 'social', 'wellness', 'food', 'other'];
```

### 3. Modify Event Fields

Adjust the form in `app/events/create/page.tsx` to add/remove fields based on your needs.

### 4. Change Data Storage

Currently using JSON file storage (`data/events.json`). For production, consider:
- **PostgreSQL** with Prisma
- **MongoDB** with Mongoose
- **Supabase** for a complete backend solution
- **Firebase** for real-time updates

Update `app/api/events/route.ts` to integrate your chosen database.

### 5. Customize Admin Access

Currently, admin dashboard is open. Add role-based access control:
```typescript
// In app/admin/page.tsx
const { user } = useUser();
const isAdmin = user?.publicMetadata?.role === 'admin';
```

Configure roles in your Clerk Dashboard under "User & Authentication" → "Metadata".

---

## Tech Stack

### Frontend Framework
- **[Next.js 14](https://nextjs.org/)** - React framework with App Router for optimal performance
- **[React 18](https://react.dev/)** - UI library for building interactive interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe development

### Styling & UI
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com/)** - Unstyled, accessible UI primitives
- **[Lucide Icons](https://lucide.dev/)** - Beautiful & consistent icon set
- **Custom Animations** - Smooth transitions and hover effects

### Authentication
- **[Clerk](https://clerk.com/)** - Complete user management with pre-built components
  - Social authentication
  - User profiles
  - Session management

### Data Storage
- **JSON File System** - Simple file-based storage (suitable for MVP)
- Easily replaceable with:
  - PostgreSQL + Prisma
  - MongoDB + Mongoose
  - Supabase
  - Firebase

### Development Tools
- **[ESLint](https://eslint.org/)** - Code linting for quality
- **[Prettier](https://prettier.io/)** - Code formatting
- **[TypeScript](https://www.typescriptlang.org/)** - Static type checking

### Deployment & Hosting
- **[Vercel](https://vercel.com/)** - Recommended for Next.js apps
- Compatible with Netlify, Railway, and other platforms

---

## Project Structure

```
uanime/
├── app/
│   ├── api/
│   │   └── events/
│   │       └── route.ts          # API endpoints for CRUD operations
│   ├── events/
│   │   ├── [id]/
│   │   │   └── page.tsx          # Event details page
│   │   ├── create/
│   │   │   └── page.tsx          # Event creation form
│   │   └── page.tsx              # Events listing with search/filter
│   ├── admin/
│   │   └── page.tsx              # Admin dashboard
│   ├── layout.tsx                # Root layout with Clerk provider
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── components/
│   ├── layout/
│   │   ├── navbar.tsx            # Navigation bar
│   │   └── footer.tsx            # Footer
│   └── shared/                   # Reusable components
├── lib/
│   ├── hooks/                    # Custom React hooks
│   └── utils.ts                  # Utility functions
├── data/
│   └── events.json               # Event data storage
└── public/                       # Static assets
```

---

## API Routes

### GET `/api/events`
Fetch all events or filter by status
```typescript
// Fetch all events
GET /api/events

// Fetch only approved events
GET /api/events?status=approved

// Fetch pending events
GET /api/events?status=pending
```

### POST `/api/events`
Create a new event
```typescript
POST /api/events
Body: {
  title: string
  date: string
  time: string
  location: string
  description: string
  category: string
  capacity?: string
  imageUrl?: string
  createdBy: string
  createdByName: string
}
```

### PATCH `/api/events`
Update event status (approve/reject)
```typescript
PATCH /api/events?id={eventId}
Body: {
  status: 'approved' | 'rejected'
}
```

### DELETE `/api/events`
Delete an event
```typescript
DELETE /api/events?id={eventId}
```

---

## Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Import Project"
   - Select your GitHub repository
   - Add environment variables:
     - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
     - `CLERK_SECRET_KEY`
     - `NEXT_PUBLIC_BASE_URL` (your domain)
   - Click "Deploy"

3. **Set up your domain**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain or use the provided vercel.app URL

### Other Deployment Options

**Netlify**
```bash
npm run build
# Deploy the .next folder
```

**Railway**
- Connect GitHub repository
- Add environment variables
- Deploy automatically on push

**Self-hosted**
```bash
npm run build
npm start
# Use PM2 for process management
```

---

## Future Enhancements

### Planned Features
- [ ] Image upload functionality (Cloudinary/Uploadcare integration)
- [ ] RSVP system with attendee limits
- [ ] Email notifications for event updates
- [ ] User profiles showing created/attended events
- [ ] Event editing functionality
- [ ] Calendar view for events
- [ ] Location map integration (Google Maps)
- [ ] Event comments and reviews
- [ ] Favorite/bookmark events
- [ ] Share events on social media

### Database Migration
When ready to scale, consider migrating to:
1. **Supabase** (Recommended for quick setup)
   - Built-in authentication
   - Real-time subscriptions
   - Storage for images
   
2. **PostgreSQL + Prisma**
   - Type-safe database queries
   - Easy migrations
   - Great developer experience

3. **MongoDB + Mongoose**
   - Flexible schema
   - Great for rapid iteration

---

## Contributing

We welcome contributions from the community! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add some amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style
- Add TypeScript types for new features
- Test your changes thoroughly
- Update documentation as needed

---

## Support & Community

- **Instagram**: [@everyday.girl.club](https://www.instagram.com/everyday.girl.club/)
- **Issues**: Report bugs or request features via GitHub Issues
- **Discussions**: Share ideas and ask questions in GitHub Discussions

---

## License

This project is open source and available under the [MIT License](LICENSE.md).

---

## Acknowledgments

- Built with [Precedent](https://precedent.dev/) template by Steven Tey
- Inspired by the Everyday Girl Club community
- Special thanks to all contributors and community members

---

<p align="center">
  Made with 💖 for the Everyday Girl Club community
</p>

<p align="center">
  <strong>Connect, Create, and Celebrate Together ✨</strong>
</p>
