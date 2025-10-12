// /src/app/roadmap/page.tsx
import React from "react";

type Sect = {
  emoji: string;
  title: string;
  items: string[]; // chaque string = un paragraphe centré
};

const SECTIONS: Sect[] = [
  {
    emoji: "🧱",
    title: "1. Foundation – Roles & Traits",
    items: [
      "Our ecosystem is built on two core pillars that will shape the value and utility of Angry Whales over time:",
      "• Roles — Exclusive roles will unlock real benefits such as 🎟 private raffles, 🚀 priority access to future drops & collabs, 🎯 strategic WL allocations, 🧠 access to private zones and perks.",
      "• Specific Traits — Certain traits within the collection will grant special access or benefits. These traits will have real utility, and their advantages will activate depending on the strategies we deploy. Over time, they’ll become key elements for accessing exclusive events, collabs, and rewards.",
    ],
  },
  {
    emoji: "💰",
    title: "2. Strategic Collaborations & Value Creation",
    items: [
      "We aim to use roles and traits as real levers to create tangible value for our holders through strategic partnerships.",
      "A concrete example is our collaboration with Stoned Rabbits. We acquired passes that generate revenue from slots. This revenue is deposited into the project wallet and then redistributed to holders, allowing them to benefit directly from real gains.",
      "This model will be expanded with future partnerships to create recurring value streams for our community.",
    ],
  },
  {
    emoji: "🎮",
    title: "3. Abyss Run — The Game Ecosystem",
    items: [
      "Our third pillar is the Angry Whales: Abyss Run game. This isn’t just a mini-game, it’s a core part of our ecosystem.",
      "🐋 Access will be exclusive to holders with 50+ NFTs. The game is constantly evolving, with regular updates, new mechanics, levels, and hidden surprises. While playing, some of you will randomly encounter rare events, with chances to earn 🧭 special Angry Whales NFTs, 💰 ETH rewards, 🎁 unique items and collab NFTs.",
      "These events are completely random, keeping the thrill and rarity alive. Over time, we’ll add 🏆 tournaments & leaderboards, 🔥 NFT-based boosts & skins, 🎉 surprise drops & seasonal events.",
      "Abyss Run will gamify the ecosystem and create new ways to reward active and committed holders.",
    ],
  },
  {
    emoji: "🧠",
    title: "4. Art & Brand Value",
    items: [
      "Our art is a major strength. Strengthening our brand through high-quality visuals will increase the overall value of the collection in the long run.",
      "This added value will allow us to explore bigger opportunities, both Web3 and IRL, and give holders access to benefits that go beyond traditional NFT projects.",
    ],
  },
  {
    emoji: "🌐",
    title: "5. Community at the Core",
    items: [
      "The community is the beating heart of Angry Whales. By giving real meaning and utility to our NFTs, we’re not just building a collection, we’re creating a living ecosystem where every holder can play a role and benefit from the collective growth.",
      "👑 We’re building something long term. This is just the beginning.",
    ],
  },
];

export default function RoadmapPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14">
      {/* Logo centré */}
      <div className="flex justify-center mb-4 sm:mb-6">
        <img
          src="/aw-logo-yellow.png"
          alt="Angry Whales"
          className="h-12 sm:h-16 md:h-20 w-auto"
        />
      </div>

      {/* Titre principal */}
      <h1
        className="text-center font-extrabold mb-8 sm:mb-10"
        style={{
          color: "#facc15",
          fontSize: "clamp(32px, 6vw, 56px)",
          lineHeight: "1.2",
        }}
      >
        ANGRY WHALES — ROADMAP 2025 & BEYOND
      </h1>

      {/* Colonne centrée */}
      <div className="mx-auto max-w-2xl space-y-10">
        {SECTIONS.map((s) => (
          <Section key={s.title} {...s} />
        ))}
      </div>

      {/* visuel en bas */}
      <div className="mt-10 flex justify-center">
        <img
          src="/roadmap-whale.png"
          alt="Angry Whales roadmap artwork"
          className="max-w-full h-auto rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}

/** Section centrée : emoji + titre, puis paragraphes centrés */
function Section({ emoji, title, items }: Sect) {
  return (
    <div className="w-full">
      {/* Ligne de titre centrée */}
      <div className="flex items-center justify-center gap-3">
        <span
          className="select-none leading-none"
          style={{ fontSize: "clamp(20px, 3.2vw, 28px)" }}
          aria-hidden
        >
          {emoji}
        </span>
        <h2
          className="font-extrabold text-center"
          style={{
            color: "rgba(239,246,255,0.95)",
            fontSize: "clamp(18px, 3.2vw, 28px)",
            lineHeight: "1.25",
          }}
        >
          {title}
        </h2>
      </div>

      {/* Paragraphes centrés */}
      <div className="mt-3 flex justify-center">
        <div
          className="space-y-3 text-center"
          style={{
            color: "rgba(239,246,255,0.9)",
            fontSize: "clamp(15px, 2vw, 17px)",
            lineHeight: "1.75",
          }}
        >
          {items.map((it, i) => (
            <p key={i}>{it}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
