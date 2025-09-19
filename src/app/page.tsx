import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
      <div className="flex items-center justify-center max-w-[90vw] max-h-[90vh]">
        <Image
          src="/logo.svg"
          alt="BowJobs LLC"
          width={800}
          height={635}
          priority
          className="w-auto h-auto max-w-full max-h-full object-contain drop-shadow-[0_0_20px_rgba(167,210,234,0.3)] hover:drop-shadow-[0_0_30px_rgba(167,210,234,0.5)] transition-all duration-300 ease-in-out
            sm:max-w-[80vw] sm:max-h-[80vh]
            md:max-w-[70vw] md:max-h-[70vh]
            lg:max-w-[60vw] lg:max-h-[60vh]
            xl:max-w-[50vw] xl:max-h-[50vh]"
        />
      </div>
    </div>
  );
}
