import Header from "@/components/header"
import HeroSlideshow from "@/components/hero-slideshow"
import Gallery from "@/components/gallery"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSlideshow />
      <Gallery />
      <Footer />
    </div>
  )
}
