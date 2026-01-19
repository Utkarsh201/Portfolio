export interface Release {
  title: string;
  version?: string;
  items: string[];
}

export interface MonthlyRelease {
  month: string;
  releases: Release[];
}

export const timelineData: MonthlyRelease[] = [
  {
    month: "November 2025",
    releases: [
      {
        title: "KIT",
        version: "v0.31.7",
        items: [
          "[BUG]: Drizzle Kit push to Postgres 18 produces unecessary DROP SQL when the schema was NOT changed",
        ],
      },
      {
        title: "Drizzle Studio updates",
        items: [
          "Enhanced range selection for copying/pasting data between cells.",
          "Added support for CSV files import.",
          "Added the ability to expand a row in the right-side panel.",
          "Added SQL editor for default values and generated expressions.",
          "Fixed an issue with multi-dimensional arrays.",
        ],
      },
    ],
  },
  {
    month: "December 2025",
    releases: [
      {
        title: "Drizzle Beta",
        version: "v1.0.0-beta.8",
        items: [],
      },
      {
        title: "Seed Features",
        items: [
          "ignore column in refinements",
          "Added min, max parameters to time generator",
          "Added min, max parameters to timestamp generator",
          "Added min, max parameters to datetime generator",
          "PostgreSQL sequences updating after seed",
        ],
      },
      {
        title: "Bug Fixes",
        items: [
          "[BUG]: drizzle seed doesn't work with libSQL",
          "[BUG]: Seed UUIDs not compatible with Zod/v4",
          "[BUG]: drizzle seed generates invalid input value (number) for enum strings (pg)",
          "[BUG]: drizzle seed breaks serial sequence sync with Postgres serial type",
        ],
      },
    ],
  },
  {
    month: "This month",
    releases: [],
  },
];
