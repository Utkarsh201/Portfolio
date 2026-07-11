"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, Headphones, BookOpen, Gamepad2, ExternalLink } from "lucide-react";
import { nowData } from "@/data/now";

export function ContactSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("sent");
      setEmail("");
      setMessage("");

      // Reset after 4 seconds
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to send message."
      );
    }
  };

  return (
    <section id="contact" className="w-full px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Two-column grid: Contact form left, Now cards right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

          {/* Left Column — Contact Form */}
          <div className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-lime-accent/5 blur-[100px] pointer-events-none rounded-full" />

            {/* Section Header */}
            <div className="mb-10 relative z-10">
              <p className="text-lime-accent text-sm font-medium mb-2">
                Get in touch
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Contact
              </h2>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="w-full space-y-5 relative z-10">
              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  disabled={status === "sending"}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-lime-accent/50 focus:border-lime-accent transition-colors disabled:opacity-50"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What would you like to say?"
                  disabled={status === "sending"}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-lime-accent/50 focus:border-lime-accent transition-colors resize-none disabled:opacity-50 scrollbar-none"
                />
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-lime-accent text-background font-medium text-sm hover:bg-lime-accent-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : status === "sent" ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>

              {/* Error */}
              {status === "error" && (
                <p className="text-sm text-red-500">{errorMsg}</p>
              )}

              {/* Success */}
              {status === "sent" && (
                <p className="text-sm text-lime-accent">
                  Thanks! Your message has been sent.
                </p>
              )}
            </form>
          </div>

          {/* Right Column — Now Cards */}
          <div className="flex flex-col gap-4">

            {/* Now Listening */}
            <div className="flex-1 bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-lime-accent/40 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-lime-accent/10 flex items-center justify-center">
                  <Headphones className="w-4 h-4 text-lime-accent" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">Now Listening</h3>
              </div>
              {/* Spotify Embed */}
              <div className="rounded-xl overflow-hidden">
                <iframe
                  src={nowData.listening.spotifyEmbedUrl}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-xl"
                  title="Spotify Now Playing"
                />
              </div>
            </div>

            {/* Now Reading */}
            <a
              href={`https://openlibrary.org/isbn/${nowData.reading.isbn}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-lime-accent/40 transition-colors block group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-lime-accent/10 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-lime-accent" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">Now Reading</h3>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex items-center gap-4 pl-10">
                {/* Book Cover from Open Library */}
                <img
                  src={`https://covers.openlibrary.org/b/isbn/${nowData.reading.isbn}-M.jpg`}
                  alt={nowData.reading.title}
                  className="w-12 h-[72px] rounded-md object-cover shadow-sm flex-shrink-0"
                />
                <div>
                  <p className="text-foreground font-medium text-base group-hover:text-lime-accent transition-colors">
                    {nowData.reading.title}
                  </p>
                  <p className="text-muted-foreground text-sm mt-0.5">
                    by {nowData.reading.author}
                  </p>
                </div>
              </div>
            </a>

            <a
              href={nowData.playing.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-lime-accent/40 transition-colors block group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-lime-accent/10 flex items-center justify-center">
                    <Gamepad2 className="w-4 h-4 text-lime-accent" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">Now Playing</h3>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex items-center gap-4 pl-10">
                {/* Game Cover */}
                <img
                  src={nowData.playing.coverUrl}
                  alt={nowData.playing.title}
                  className="w-16 h-[72px] rounded-md object-cover shadow-sm flex-shrink-0"
                />
                <div>
                  <p className="text-foreground font-medium text-base group-hover:text-lime-accent transition-colors">
                    {nowData.playing.title}
                  </p>
                  <p className="text-muted-foreground text-sm mt-0.5">
                    {nowData.playing.platform}
                  </p>
                </div>
              </div>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}

