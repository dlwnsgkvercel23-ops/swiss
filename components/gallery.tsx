"use client"

import { useState } from "react"
import Image from "next/image"

const galleryData = {
  WORK: [
    {
      id: 1,
      thumbnail: "/work-event-management.png",
      description: "이벤트 관리 및 현장 업무",
    },
    {
      id: 2,
      thumbnail: "/work-office-professional.png",
      description: "오피스 전문 업무 환경",
    },
  ],
  LIFE: [
    {
      id: 1,
      thumbnail: "/life-winter-friends-gathering.png",
      description: "겨울 친구들과의 따뜻한 모임",
    },
    {
      id: 2,
      thumbnail: "/life-nature-walk-peaceful.png",
      description: "자연 속 평화로운 산책",
    },
  ],
  CAMPING: [
    {
      id: 1,
      thumbnail: "/camping-mountain-family-scene.jpg",
      description: "산악 가족 캠핑 장면",
    },
    {
      id: 2,
      thumbnail: "/camping-family-outdoor-cooking.jpg",
      description: "가족 아웃도어 쿠킹 장면",
    },
  ],
  SPORTS: [
    {
      id: 1,
      thumbnail: "/sports-golf-couple-golden-hour.png",
      description: "골든아워 커플 골프 라운딩",
    },
    {
      id: 2,
      thumbnail: "/sports-skiing-couple-winter.png",
      description: "커플 스키 윈터 스포츠",
    },
  ],
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<any>(null)

  const categories = Object.keys(galleryData) as Array<keyof typeof galleryData>
  const leftColumn = ["WORK", "CAMPING"]
  const rightColumn = ["LIFE", "SPORTS"]

  return (
    <section className="py-24 px-6 bg-muted/30" id="gallery">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-wider text-foreground mb-4">GALLERY</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="gallery-grid">
          {/* Left Column */}
          <div className="space-y-16">
            {leftColumn.map((category) => (
              <div key={category} className="space-y-8">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-2xl md:text-3xl font-bold tracking-wider text-primary">{category}</h3>
                </div>
                <div className="grid gap-6">
                  {galleryData[category as keyof typeof galleryData].map((item) => (
                    <div
                      key={item.id}
                      className="group cursor-pointer overflow-hidden rounded-xl bg-card shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1"
                      onClick={() => setSelectedImage(item)}
                    >
                      <div className="relative aspect-[3/2] overflow-hidden">
                        <Image
                          src={item.thumbnail || "/placeholder.svg"}
                          alt={item.description}
                          fill
                          className="object-cover transition-all duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-16">
            {rightColumn.map((category) => (
              <div key={category} className="space-y-8">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-2xl md:text-3xl font-bold tracking-wider text-primary">{category}</h3>
                </div>
                <div className="grid gap-6">
                  {galleryData[category as keyof typeof galleryData].map((item) => (
                    <div
                      key={item.id}
                      className="group cursor-pointer overflow-hidden rounded-xl bg-card shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1"
                      onClick={() => setSelectedImage(item)}
                    >
                      <div className="relative aspect-[3/2] overflow-hidden">
                        <Image
                          src={item.thumbnail || "/placeholder.svg"}
                          alt={item.description}
                          fill
                          className="object-cover transition-all duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[80vh] w-full animate-in zoom-in-95 duration-300">
            <Image
              src={selectedImage.thumbnail || "/placeholder.svg"}
              alt={selectedImage.description}
              width={800}
              height={600}
              className="w-full h-auto object-contain rounded-xl shadow-2xl"
            />
            <button
              className="absolute top-4 right-4 text-white bg-black/70 hover:bg-black/90 rounded-full p-3 transition-all duration-200 hover:scale-110"
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-4 right-4 text-white bg-black/70 backdrop-blur-sm p-6 rounded-xl">
              <p className="text-lg font-medium">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
