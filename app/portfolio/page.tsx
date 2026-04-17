"use client";

import { useState, useEffect } from "react";

export default function Portfolio() {
  const [category, setCategory] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const images = [
    { src: "/1.jpeg", type: "wedding" },
    { src: "/2.jpeg", type: "profile" },
    { src: "/3.jpeg", type: "id" },
    { src: "/4.jpeg", type: "wedding" },
    { src: "/5.jpeg", type: "profile" },
    { src: "/6.jpeg", type: "id" },
  ];

  const filteredImages =
    category === "all"
      ? images
      : images.filter((img) => img.type === category);

  const prevImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredImages.length) % filteredImages.length
    );
  };

  const nextImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredImages.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;

      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "Escape") setSelectedIndex(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredImages.length]);

  return (
    <main className="min-h-screen bg-[#f8f5f2] p-10">
      <h1 className="text-3xl font-light mb-10 text-center">
        Portfolio
      </h1>

      {/* 카테고리 */}
      <div className="flex justify-center mb-12 text-sm">
        <button onClick={() => setCategory("all")} className="mr-6 hover:underline">
          전체
        </button>
        <button onClick={() => setCategory("wedding")} className="mr-6 hover:underline">
          웨딩
        </button>
        <button onClick={() => setCategory("profile")} className="mr-6 hover:underline">
          프로필
        </button>
        <button onClick={() => setCategory("id")} className="hover:underline">
          증명
        </button>
      </div>

      {/* 이미지 그리드 */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredImages.map((img, i) => (
          <div key={i} className="overflow-hidden cursor-pointer">
<img
  src={img.src}
  alt="portfolio"
  onClick={() => setSelectedIndex(i)}
  className="w-full aspect-[3/4] object-cover hover:scale-105 transition"
/>
          </div>
        ))}
      </div>

      {/* 모달 */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative flex items-center justify-center">

            {/* 닫기 버튼 */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-2 right-2 text-white text-2xl bg-black/50 px-2 rounded"
            >
              ×
            </button>

            {/* 이전 버튼 */}
            <button
              onClick={prevImage}
              className="absolute left-[-50px] text-white text-3xl"
            >
              ‹
            </button>

            {/* 확대 이미지 */}
            <img
              src={filteredImages[selectedIndex].src}
              alt="확대 이미지"
              className="max-w-[90vw] max-h-[90vh]"
            />

            {/* 다음 버튼 */}
            <button
              onClick={nextImage}
              className="absolute right-[-50px] text-white text-3xl"
            >
              ›
            </button>

          </div>
        </div>
      )}
    </main>
  );
}