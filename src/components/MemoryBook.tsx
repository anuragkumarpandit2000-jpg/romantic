"use client";

import { useRef } from "react";
import HTMLFlipBook from "react-pageflip";

export default function MemoryBook() {
  const bookRef = useRef<any>(null);

  const photos = [
    "/memory/memories (0).jpeg", // Cover
    "/memory/memories (1).jpeg",
    "/memory/memories (2).jpeg",
    "/memory/memories (3).jpeg",
    "/memory/memories (4).jpeg",
    "/memory/memories (5).jpeg",
    "/memory/memories (6).jpeg",
    "/memory/memories (7).jpeg",
    "/memory/memories (8).jpeg",
    "/memory/memories (9).jpeg",
    "/memory/memories (10).jpeg",
  ];

  return (
    <div className="flex flex-col items-center">
      <p className="text-pink-300 text-center mb-4 animate-pulse">
        📖 Flip Pages Using Arrows Below 👇
      </p>

      <HTMLFlipBook
        ref={bookRef}
        width={300}
        height={450}
        showCover={true}
        mobileScrollSupport={true}
        className=""
        style={{}}
        startPage={0}
        size="fixed"
        minWidth={300}
        maxWidth={300}
        minHeight={450}
        maxHeight={450}
        drawShadow={true}
        flippingTime={800}
        usePortrait={true}
        startZIndex={0}
        autoSize={false}
        maxShadowOpacity={0.5}
        clickEventForward={true}
        useMouseEvents={true}
        swipeDistance={30}
        showPageCorners={true}
        disableFlipByClick={false}
      >
        {photos.map((photo, index) => (
          <div
            key={index}
            className="bg-white flex items-center justify-center overflow-hidden"
          >
            <img
              src={photo}
              alt={`memory-${index}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </HTMLFlipBook>

      <div className="flex gap-8 mt-5">
        <button
          onClick={() => bookRef.current?.pageFlip()?.flipPrev()}
          className="px-5 py-3 rounded-full bg-pink-500 text-white text-2xl hover:scale-110 transition"
        >
          ⬅️
        </button>

        <button
          onClick={() => bookRef.current?.pageFlip()?.flipNext()}
          className="px-5 py-3 rounded-full bg-pink-500 text-white text-2xl hover:scale-110 transition"
        >
          ➡️
        </button>
      </div>
    </div>
  );
}
