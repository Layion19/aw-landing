// src/app/abyssrun/page.tsx
export default function AbyssRunPage() {
  return (
    <main
      className="w-screen h-screen m-0 p-0 overflow-hidden bg-black"
    >
      <iframe
        src="https://abyss-run.onrender.com"
        className="w-full h-full border-none"
        allow="fullscreen; gamepad; clipboard-read; clipboard-write"
        loading="eager"
        referrerPolicy="no-referrer"
        title="Abyss Run"
      />
    </main>
  )
}