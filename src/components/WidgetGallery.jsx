import React, { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";

const WidgetGallery = () => {
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1503387769-9cbd620c2d8e?w=400&h=400&fit=crop",
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef(null);

  const handleAddImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (event) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const newImages = [];

      Array.from(files).forEach((file) => {
        if (file.type.startsWith("image/")) {
          const imageUrl = URL.createObjectURL(file);
          newImages.push(imageUrl);
        }
      });

      if (newImages.length > 0) {
        setImages([...images, ...newImages]);
      }
      event.target.value = "";
    }
  };

  const addSampleImage = () => {
    const newImages = [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=400&h=400&fit=crop",
    ];
    const randomImage = newImages[Math.floor(Math.random() * newImages.length)];
    setImages([...images, randomImage]);
  };

  const nextImages = () => {
    if (currentIndex + 3 < images.length) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevImages = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const getVisibleImages = () => {
    return images.slice(currentIndex, currentIndex + 3);
  };

  const ImageCard = ({ src }) => (
    <div className="group overflow-visible rounded-xl cursor-pointer">
      <img
        src={src}
        alt="Gallery"
        className="w-full h-full object-cover aspect-square rounded-xl transition-all duration-400 grayscale hover:grayscale-0 hover:-rotate-6 hover:scale-110 hover:-translate-y-2 hover:shadow-2xl"
      />
    </div>
  );

  const IconButtonClass = `p-4 rounded-3xl bg-[#181717]/60 text-gray-400 hover:text-white transition-all duration-300 cursor-pointer border-none shadow-[-1px_-2px_20px_2px_rgba(0,0,0,0.40)] hover:bg-gradient-to-br hover:from-[#9bbded] hover:to-[#393838]`;

  return (
    <div className="bg-[#373E44] rounded-2xl border border-gray-600/30 p-6 transition-all duration-300 shadow-[10px_10px_10px_rgba(5,7,10,0.4)] min-h-[300px]">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="image/*"
        multiple
        className="hidden"
      />

      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center pt-2 w-12">
          <div className="mb-6 opacity-50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              className="size-6 text-white"
            >
              <defs>
                <linearGradient
                  id="questionGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#A3ADBA" />
                </linearGradient>
              </defs>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                stroke="url(#questionGradient)"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-1 mt-20">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="w-3 h-3 bg-gray-500/20 rounded hover:bg-gray-300/60 transition-colors"
              />
            ))}
          </div>
          <div className="flex-1" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-15">
            <h2 className="text-l font-mediun py-4 px-10 rounded-2xl bg-[#171717] text-[#FFFFFF]">
              Gallery
            </h2>

            <div className="flex space-x-3 items-center mr-2">
              <button
                onClick={handleAddImageClick}
                className="flex items-center space-x-2 px-4 py-3 mr-14 rounded-3xl text-sm font-medium bg-gray-400/10 text-white hover:bg-gray-700/10 transition-all duration-200 shadow-[10px_10px_10px_rgba(5,7,10,0.4)]"
              >
                <Plus size={18} />
                <span>ADD IMAGE</span>
              </button>
              <div className="flex gap-2 mr-4 space-x-2">
                <button
                  className={`${IconButtonClass} ${
                    currentIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  aria-label="Previous Image"
                  onClick={prevImages}
                  disabled={currentIndex === 0}
                >
                  <ArrowLeft size={20} />
                </button>
                <button
                  className={`${IconButtonClass} ${
                    currentIndex + 3 >= images.length
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                  aria-label="Next Image"
                  onClick={nextImages}
                  disabled={currentIndex + 3 >= images.length}
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-8">
            {getVisibleImages().map((src, index) => (
              <ImageCard key={currentIndex + index} src={src} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WidgetGallery;
