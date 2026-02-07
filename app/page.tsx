import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-black p-4 relative">
      <Image
        src="/august.jpg"
        alt="August"
        width={800}
        height={800}
        className="max-h-[90svh] w-auto rounded-2xl object-contain"
        priority
        sizes="(max-width: 768px) 100vw, 800px"
      />
      <a
        href="https://pond.audio"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 text-xs text-white/30 hover:text-white/60 transition-colors"
      >
        Created by Jamie Pond
      </a>
    </div>
  );
}
