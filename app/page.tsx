export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5f2] flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-5xl font-light tracking-widest mb-6">
        EDAM STUDIO
      </h1>

      <p className="text-[#666] mb-10">
        순간을 담아, 오래도록 기억되도록
      </p>

      <a
        href="/contact"
        className="px-8 py-3 border border-black hover:bg-black hover:text-white transition"
      >
        예약하기
      </a>

    </main>
  );
}