"use client";

import Image from "next/image";
import Link from "next/link";
import useScroll from "@/lib/hooks/use-scroll";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Calendar, LayoutDashboard } from "lucide-react";

export default function NavBar() {
  const scrolled = useScroll(50);

  return (
    <>
      <div
        className={`fixed top-0 flex w-full justify-center ${
          scrolled
            ? "border-b border-pink-200 bg-white/80 backdrop-blur-xl"
            : "bg-white/0"
        } z-30 transition-all`}
      >
        <div className="mx-5 flex h-16 w-full max-w-screen-xl items-center justify-between">
          <Link href="/" className="flex items-center font-display text-2xl">
            <span className="text-3xl mr-2">✨</span>
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent font-bold">
              Everyday Girl Club
            </span>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link 
              href="/events" 
              className="hidden md:flex items-center gap-2 text-gray-700 hover:text-pink-600 transition-colors font-medium"
            >
              <Calendar className="h-4 w-4" />
              Events
            </Link>
            
            <SignedOut>
              <SignInButton mode="modal">
                <button className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-2 text-sm text-white font-semibold transition-all hover:from-pink-600 hover:to-rose-600 shadow-md hover:shadow-lg">
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
            
            <SignedIn>
              <UserButton>
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="Events"
                    labelIcon={<Calendar className="h-4 w-4" />}
                    href="/events"
                  />
                  <UserButton.Link
                    label="Admin Dashboard"
                    labelIcon={<LayoutDashboard className="h-4 w-4" />}
                    href="/admin"
                  />
                </UserButton.MenuItems>
              </UserButton>
            </SignedIn>
          </div>
        </div>
      </div>
    </>
  );
}
