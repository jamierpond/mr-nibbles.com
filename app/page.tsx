import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-black p-4">
      <Image
        src="/august.jpg"
        alt="August"
        width={800}
        height={800}
        className="max-h-[90svh] w-auto rounded-2xl object-contain"
        priority
        sizes="(max-width: 768px) 100vw, 800px"
      />
    </div>
  );
}
