"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { Sparkles, ArrowRight, Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <Container size="lg" className="flex h-16 items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center group transition-transform active:scale-95 shrink-0"
          title="mockyone - AI Mock Interview Platform"
        >
          <Logo showBetaBadge size="md" />
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-muted-foreground">
          <Link
            href="/#features"
            className="hover:text-foreground transition-colors"
          >
            Features
          </Link>
          <Link
            href="/#how-it-works"
            className="hover:text-foreground transition-colors"
          >
            How it Works
          </Link>
          <Link
            href="/#pricing"
            className="hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/dashboard"
            className="hover:text-foreground transition-colors"
          >
            Dashboard
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          <ThemeToggle />

          <Link href="/sign-in" className="hidden sm:inline-flex">
            <Button variant="ghost" size="sm" className="cursor-pointer">
              Sign In
            </Button>
          </Link>

          <Link href="/interview/new" className="hidden xs:inline-flex sm:inline-flex">
            <Button size="sm" className="gap-1.5 group font-medium cursor-pointer">
              <Sparkles className="h-3.5 w-3.5 text-emerald-200 transition-transform group-hover:rotate-12" />
              <span>Start Interview</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
            aria-label="Toggle mobile navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border/40 bg-background/95 backdrop-blur-2xl px-6 py-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3.5 text-sm font-medium">
            <Link
              href="/#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors py-1"
            >
              Features
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors py-1"
            >
              How it Works
            </Link>
            <Link
              href="/#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors py-1"
            >
              Pricing
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors py-1"
            >
              Dashboard
            </Link>
            <Link
              href="/sign-in"
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors py-1"
            >
              Sign In
            </Link>
          </nav>

          <div className="pt-3 border-t border-border/40">
            <Link
              href="/interview/new"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-block"
            >
              <Button size="default" className="w-full gap-2 font-medium cursor-pointer">
                <Sparkles className="h-4 w-4 text-emerald-200" />
                <span>Start Mock Interview</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
