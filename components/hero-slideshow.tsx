"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    image: "/slideshow1.jpg",
    mobileImage: "/slideshow1-mobile.jpg",
    text: "스위스밀리터리",
    description: "당신의 도전이 시작되는 곳",
  },
  {
    id: 2,
    image: "/slideshow2.jpg",
    mobileImage: "/slideshow2-mobile.jpg",
    text: "어떤 환경에서도 흔들림 없는",
    description: "스위스밀리터리 조끼",
  },
  {
    id: 3,
    image: "/slideshow3-new.jpg",
    mobileImage: "/slideshow3-new.jpg",
    text: "당신의 일상을 더 완벽하게",
    description: "스위스밀리터리 조끼",
  },
  {
    id: 4,
    image: "/slideshow4-new.jpg",
    mobileImage: "/slideshow4-new.jpg",
    text: "당신에게 올겨울",
    description: "따스함과 행복을 드립니다",
  },
  {
    id: 5,
    image: "/slideshow5.jpg",
    mobileImage: "/slideshow5-mobile.png",
  },
]

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => {
      clearInterval(timer)
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative w-full pt-20 md:pt-24 overflow-hidden slideshow-container">
      {/* 모바일에서는 화면 너비 기준 정사각형, 데스크톱에서는 전체 높이 사용 */}
      <div className="relative w-full md:h-[calc(100vh-8rem)] aspect-square md:aspect-auto">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out slide ${
              index === currentSlide ? "translate-x-0" : index < currentSlide ? "-translate-x-full" : "translate-x-full"
            }`}
          >
            <div
              className={`w-full h-full bg-no-repeat bg-center ${isMobile ? "bg-contain" : "bg-cover"}`}
              style={{
                backgroundImage: `url(${isMobile && slide.mobileImage ? slide.mobileImage : slide.image})`,
              }}
            >
              <div className="absolute inset-0 bg-black/30 sm:bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-4 sm:px-6 max-w-4xl">
                  {slide.text && (
                    <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 tracking-wider text-balance drop-shadow-lg">
                      {slide.text}
                    </h2>
                  )}
                  {slide.description && (
                    <p className="text-base sm:text-lg md:text-xl text-white/90 tracking-wide drop-shadow-md">
                      {slide.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 z-10"
          onClick={prevSlide}
        >
          <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 z-10"
          onClick={nextSlide}
        >
          <ChevronRight size={20} className="sm:w-6 sm:h-6" />
        </Button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
