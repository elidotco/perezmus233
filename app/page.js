import HeroSection from "@/sections/HeroSection";
import Image from "next/image";

export default function Home() {
  return (
    <main className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 mt-56  gap-16 sm:p-20">
      <HeroSection />
    </main>
  );
}
