import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"

export default function GalleryPage() {
  const galleryImages = [
    {
      src: "/camping-mountain-family-scene.jpg",
      alt: "Mountain Camping",
      category: "캠핑",
    },
    {
      src: "/lifestyle-outdoor-activities-hiking-and-camping.jpg",
      alt: "Outdoor Activities",
      category: "아웃도어",
    },
    {
      src: "/swiss-alpine-hiking-adventure-with-backpacks-and-m.jpg",
      alt: "Alpine Hiking",
      category: "등산",
    },
    {
      src: "/outdoor-expedition-gear-and-equipment-in-wildernes.jpg",
      alt: "Expedition Gear",
      category: "장비",
    },
    {
      src: "/extreme-sports-gear-for-mountain-climbing-and-adve.jpg",
      alt: "Extreme Sports",
      category: "익스트림",
    },
    {
      src: "/swiss-military-style-backpack-and-tactical-gear.jpg",
      alt: "Tactical Gear",
      category: "전술장비",
    },
    {
      src: "/camping-family-outdoor-cooking.jpg",
      alt: "Family Camping",
      category: "가족캠핑",
    },
    {
      src: "/mountain-camping-scene-with-tent-and-people-around.jpg",
      alt: "Mountain Camping Scene",
      category: "캠핑",
    },
    {
      src: "/urban-outdoor-lifestyle-with-swiss-design-products.jpg",
      alt: "Urban Lifestyle",
      category: "도시생활",
    },
    {
      src: "/winter-sports-equipment-and-swiss-outdoor-gear.jpg",
      alt: "Winter Sports",
      category: "겨울스포츠",
    },
    {
      src: "/professional-outdoor-work-gear-and-equipment.jpg",
      alt: "Professional Gear",
      category: "전문장비",
    },
    {
      src: "/sports-golf-mountain-course.png",
      alt: "Golf",
      category: "골프",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/slideshow3-mobile.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">GALLERY</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto text-balance">
            스위스밀리터리와 함께하는 순간들
          </p>
        </div>

        {/* Back Button */}
        <Link href="/" className="absolute top-6 left-6 z-20">
          <Button
            variant="outline"
            size="sm"
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-black"
          >
            <ArrowLeft size={16} className="mr-2" />
            홈으로
          </Button>
        </Link>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="group relative aspect-square overflow-hidden rounded-lg bg-muted">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white text-sm font-medium mb-1">{image.category}</p>
                    <p className="text-white/80 text-xs">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">당신의 이야기를 공유하세요</h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto text-balance">
            스위스밀리터리와 함께한 특별한 순간을 SNS에 공유해주세요. #스위스밀리터리
          </p>
          <Link href="/#gallery">
            <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
              제품 보러가기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
