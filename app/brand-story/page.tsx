import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"

export default function BrandStoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/slideshow5.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">BRAND STORY</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto text-balance">
            알프스의 정신, 스위스밀리터리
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

      {/* Content Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Story Section 1 */}
          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">스위스 군대의 전통</h2>
                <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                  스위스밀리터리의 역사는 단순한 패션 브랜드가 아닌, 스위스 군대의 오랜 전통과 정신에서 시작되었습니다.
                </p>
                <p className="text-lg leading-relaxed text-foreground/80">
                  혹독한 자연 속에서 군인들의 생명을 지켜주던 견고함과 정밀함은 이제 당신의 일상과 모험 속으로
                  스며듭니다.
                </p>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden">
                <Image src="/slideshow2-mobile.jpg" alt="Swiss Military Heritage" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* Story Section 2 */}
          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 relative h-80 rounded-lg overflow-hidden">
                <Image src="/swiss-military-logo-new.png" alt="Swiss Military Quality" fill className="object-cover" />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">품질의 약속</h2>
                <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                  스위스밀리터리 로고는 단순한 상징이 아닙니다. 이 로고는 우리의 모든 제품에 담긴 품질, 신뢰, 그리고
                  용기의 약속입니다.
                </p>
                <p className="text-lg leading-relaxed text-foreground/80">
                  조끼의 왼쪽 하단에 새겨진 작은 십자가는 위대한 역사를 증명하는 자랑스러운 징표입니다.
                </p>
              </div>
            </div>
          </div>

          {/* Story Section 3 */}
          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">완벽한 파트너</h2>
                <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                  우리는 끊임없이 당신의 라이프스타일에 맞는 제품을 연구합니다.
                </p>
                <p className="text-lg leading-relaxed text-foreground/80">
                  기능성과 디자인, 그리고 스위스 장인정신이 결합된 스위스밀리터리 조끼는 당신의 모든 여정에 완벽한
                  파트너가 될 것입니다.
                </p>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden">
                <Image src="/slideshow3-mobile.jpg" alt="Swiss Military Lifestyle" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center py-16 border-t border-border/20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">당신의 여정을 시작하세요</h2>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto text-balance">
              스위스밀리터리와 함께 새로운 모험을 떠나보세요. 견고함과 스타일이 만나는 특별한 경험이 기다립니다.
            </p>
            <Link href="/#gallery">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
                제품 보러가기
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
