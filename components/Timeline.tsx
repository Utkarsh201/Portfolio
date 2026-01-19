"use client";

import { ReleaseCard } from "./ReleaseCard";
import { timelineData } from "@/data/releases";

export function Timeline() {
  return (
    <section className="w-full px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {timelineData.map((monthData) => (
            <div key={monthData.month} className="flex flex-col gap-4">
              {/* Month Header */}
              <h2 className="text-foreground/60 text-sm font-medium mb-2">
                {monthData.month}
              </h2>

              {/* Release Cards */}
              {monthData.releases.length > 0 ? (
                monthData.releases.map((release, index) => (
                  <ReleaseCard
                    key={`${monthData.month}-${index}`}
                    title={release.title}
                    version={release.version}
                    items={release.items}
                  />
                ))
              ) : (
                <div className="flex-1 border border-dashed border-border rounded-xl min-h-[200px]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
