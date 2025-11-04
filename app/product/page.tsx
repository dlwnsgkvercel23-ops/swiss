"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"

interface Product {
  id: number
  name: string
  category: "발열조끼" | "안전조끼" | "쿨조끼"
  price: string
  image?: string
  description: string
}

const products: Product[] = [
  {
    id: 1,
    name: "프리미엄 발열조끼 V1",
    category: "발열조끼",
    price: "89,000원",
    description: "최고급 단열 소재로 극저온 환경에서도 체온을 유지합니다",
  },
  {
    id: 2,
    name: "프리미엄 발열조끼 V2",
    category: "발열조끼",
    price: "95,000원",
    description: "고급 내열 기능이 있는 전문가용 발열조끼",
  },
  {
    id: 3,
    name: "안전조끼 안내용",
    category: "안전조끼",
    price: "65,000원",
    description: "고시인성 반사 소재로 야간 안전을 보장합니다",
  },
  {
    id: 4,
    name: "안전조끼 작업용",
    category: "안전조끼",
    price: "72,000원",
    description: "다중 포켓이 있는 실용적인 작업용 안전조끼",
  },
  {
    id: 5,
    name: "쿨조끼 스포츠",
    category: "쿨조끼",
    price: "78,000원",
    description: "흡습 발산 기능으로 여름철 활동에 최적",
  },
  {
    id: 6,
    name: "쿨조끼 프리미엄",
    category: "쿨조끼",
    price: "85,000원",
    description: "고급 메시 소재로 최고의 통풍성을 제공합니다",
  },
  {
    id: 7,
    name: "쿨조끼 슬림핏",
    category: "쿨조끼",
    price: "72,000원",
    description: "날씬한 핏감으로 일상 착용에 좋습니다",
  },
  {
    id: 8,
    name: "발열조끼 스포츠",
    category: "발열조끼",
    price: "82,000원",
    description: "운동 성능을 극대화하는 고급 발열 조끼",
  },
]

export default function ProductPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("전체")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const categories = ["전체", "발열조끼", "안전조끼", "쿨조끼"]

  const filteredProducts =
    selectedCategory === "전체" ? products : products.filter((p) => p.category === selectedCategory)

  return (
    <div>
      <Header />

      {/* Product Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground">제품 분류</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-card text-foreground border border-border hover:border-primary/50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group cursor-pointer bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Product Image Placeholder */}
                <div className="relative w-full aspect-square bg-muted flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full w-full">
                      <svg
                        className="w-16 h-16 text-muted-foreground/50 mb-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-sm text-muted-foreground">이미지 추가 필요</p>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="mb-2">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-foreground/70 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-accent">{product.price}</p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs bg-transparent"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedProduct(product)
                      }}
                    >
                      상세보기
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-foreground/60 text-lg">해당 카테고리에 상품이 없습니다.</p>
            </div>
          )}
        </div>
      </section>

      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-300"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-card rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card">
              <h2 className="text-2xl font-bold text-foreground">{selectedProduct.name}</h2>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Image Area */}
              <div className="relative w-full aspect-square bg-muted rounded-lg flex items-center justify-center mb-6 overflow-hidden">
                {selectedProduct.image ? (
                  <Image
                    src={selectedProduct.image || "/placeholder.svg"}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full">
                    <svg
                      className="w-24 h-24 text-muted-foreground/50 mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p className="text-muted-foreground">이미지를 추가해주세요</p>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {selectedProduct.category}
                  </span>
                </div>

                <div>
                  <p className="text-sm text-foreground/70 mb-1">설명</p>
                  <p className="text-foreground leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-foreground">가격</span>
                    <span className="text-3xl font-bold text-accent">{selectedProduct.price}</span>
                  </div>
                </div>

                <Button size="lg" className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground">
                  제품 상세보기
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
