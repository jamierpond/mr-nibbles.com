import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-black">
      <Image
        src="/august.jpg"
        alt="August"
        fill
        className="object-contain"
        priority
        sizes="100vw"
      />
    </div>
  );
}
