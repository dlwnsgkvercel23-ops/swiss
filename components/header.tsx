"use client"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const Header = () => {
  const navigation = [
    { name: "BRAND STORY", href: "/brand-story" },
    { name: "PRODUCT", href: "/product" },
    { name: "GALLERY", href: "/gallery" },
    { name: "CONTACT US", href: "/contact-us" },
  ]

  return (
    <header className="w-full bg-background border-b border-foreground/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image src="/swiss-military-logo-new.png" alt="Swiss Military" width={128} height={54} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm tracking-wider text-foreground/90 hover:text-foreground transition-colors drop-shadow-sm font-medium"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Contact Button */}
          <Link href="/contact" className="hidden md:block">
            <Button variant="outline" size="sm" className="px-6 bg-transparent">
              CONTACT
            </Button>
          </Link>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 md:hidden text-foreground drop-shadow-sm order-last">
                <Menu size={20} />
                <span className="text-sm">menu</span>
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[250px] sm:w-[300px]">
              <nav className="flex flex-col space-y-6 mt-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm tracking-wider text-foreground/90 hover:text-foreground transition-colors font-medium"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link href="/contact">
                  <Button variant="outline" className="w-full bg-transparent">
                    CONTACT
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

export default Header
