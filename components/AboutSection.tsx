"use client";

export function AboutSection() {
  return (
    <section className="w-full px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-muted-foreground text-sm md:text-base leading-relaxed space-y-4">
          <p>
            I&apos;m a computer science undergrad who spends most of my time
            building backend systems, exploring machine learning, and solving
            algorithm problems.
          </p>
          <p>
            On the backend, I write TypeScript and Go. I build APIs with Node.js
            and Express, design schemas and optimize queries in PostgreSQL. I
            care about how systems scale, how data flows, and where the
            bottlenecks are. I touch Next.js and React when I have to, but
            servers and databases are more interesting to me.
          </p>
          <p>
            I&apos;m just getting started with machine learning. Right now
            I&apos;m working with NumPy, Pandas, Matplotlib, Seaborn, and
            Scikit-learn. Still learning the fundamentals, but enjoying the
            process.
          </p>
          <p>
            I&apos;ve solved over 1200+ problems across platforms like LeetCode,
            Codeforces, and AtCoder. There&apos;s something satisfying about
            finding an optimal solution and watching it pass all the test cases.
          </p>
          <p>
            I write sometimes to share my viewpoints and opinions on things that
            interest me. When I&apos;m not coding, I&apos;m reading about space
            and astrophysics, watching football/cricket/tennis, getting lost in
            movies, or listening to music.
          </p>
        </div>
      </div>
    </section>
  );
}
