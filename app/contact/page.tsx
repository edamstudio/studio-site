export default function Contact() {
  return (
    <main className="min-h-screen bg-[#f8f5f2] flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-3xl font-light mb-6">
        예약 문의
      </h1>

      <p className="text-[#666] mb-10">
        촬영 예약은 아래 링크를 통해 진행해주세요
      </p>

      <a
        href="https://naver.me/5zUfuf2H"
        target="_blank"
        className="px-8 py-3 border border-black hover:bg-black hover:text-white transition"
      >
        네이버로 예약하기
      </a>

    </main>
  );
}