// /src/app/about/page.tsx
import React from "react";

export default function AboutPage() {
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

      {/* Titre plus grand + JAUNE */}
      <h1
        className="text-center font-extrabold mb-6 sm:mb-10"
        style={{
          color: "#facc15",
          fontSize: "clamp(32px, 6vw, 56px)", // mobile → desktop fluide
          lineHeight: "1.2",
        }}
      >
        About Angry Whales
      </h1>

      {/* Texte adaptatif */}
      <div
        className="space-y-5 sm:space-y-6 text-center leading-relaxed"
        style={{
          color: "rgba(239, 246, 255, 0.9)",
          fontSize: "clamp(15px, 2vw, 17px)", // petit mobile → grand écran
        }}
      >
        <p>
          Angry Whales is more than just an NFT collection. It’s a bold{" "}
          <span style={{ color: "#facc15" }}>vision</span> — a Web3 movement
          powered by the ocean and its{" "}
          <span style={{ color: "#facc15" }}>community</span>.
        </p>

        <p>
          We’re launching <strong>3,333</strong> unique pieces — and building a{" "}
          <span style={{ color: "#facc15" }}>brand</span>, an{" "}
          <span style={{ color: "#facc15" }}>ecosystem</span>, and a{" "}
          <span style={{ color: "#facc15" }}>universe</span> around the Angry
          Whales identity.
        </p>

        <p>
          Our mission is clear: unite an engaged{" "}
          <span style={{ color: "#facc15" }}>community</span>, bring real{" "}
          <span style={{ color: "#facc15" }}>value</span> to holders, and grow
          into a <span style={{ color: "#facc15" }}>long-term project</span>{" "}
          that goes far beyond the digital space.
        </p>

        {/* Foundation: Roles & Traits */}
        <p>
          Utility starts with{" "}
          <span style={{ color: "#facc15" }}>roles & traits</span>. Exclusive
          roles unlock tangible benefits (🎟 private raffles, 🚀 priority access
          to drops & collabs, 🎯 strategic allowlists, 🧠 private zones). Certain
          traits act as keys to events, collaborations, and rewards as the
          ecosystem evolves.
        </p>

        {/* Strategic Collabs & Value */}
        <p>
          We grow through{" "}
          <span style={{ color: "#facc15" }}>strategic collaborations</span> and
          value creation. Example: acquiring revenue-generating passes with
          proceeds deposited to the project wallet and redistributed to holders —
          a win-win model we’ll expand with new partners.
        </p>

        {/* Abyss Run */}
        <p>
          <em>Abyss Run</em> is our game layer — not a side mini-game, but a core
          part of the ecosystem. It evolves with updates, new mechanics, levels,
          and hidden surprises. Access is exclusive to holders with 50+ NFTs,
          with random rare events offering chances to earn special Angry Whales
          NFTs, ETH rewards, unique items, and collab NFTs.
        </p>

        {/* Art & Brand */}
        <p>
          Our <span style={{ color: "#facc15" }}>art</span> is a major strength.
          By pushing high-quality visuals and a consistent brand identity, we aim
          to increase long-term collection value and unlock bigger opportunities
          across Web3 and IRL.
        </p>

        {/* Community */}
        <p>
          Above all, the{" "}
          <span style={{ color: "#facc15" }}>community</span> is the beating
          heart of Angry Whales. We’re building a living ecosystem where every
          committed holder can play a role and benefit from collective growth.
          This is just the beginning.
        </p>
      </div>

      {/* ✅ Image ajoutée en bas */}
      <div className="mt-8 sm:mt-10 flex justify-center">
        <img
          src="/about-whale.png"
          alt="About Angry Whales artwork"
          className="max-w-full h-auto rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
