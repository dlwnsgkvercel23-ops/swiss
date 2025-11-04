"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    // Handle form submission
    alert("문의가 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.")
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mt-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/slideshow4-mobile.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">CONTACT US</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto text-balance">
            궁금하신 점이 있으시면 언제든지 문의해주세요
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

      {/* Contact Content */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">문의하기</h2>
            <p className="text-lg text-foreground/70">제품 문의, 제휴 제안 등 언제든지 연락주세요</p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {/* CS/AS 문의 */}
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-gray-100">
                  <Phone className="w-8 h-8 text-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4 text-foreground">CS/AS 문의</h3>
              <p className="text-2xl font-bold text-center mb-2 text-foreground">02-998-8037</p>
              <p className="text-sm text-center text-foreground/60">평일 09:00 - 18:00</p>
            </div>

            {/* 업무 문의 */}
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-gray-100">
                  <Phone className="w-8 h-8 text-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4 text-foreground">업무 문의</h3>
              <p className="text-2xl font-bold text-center mb-2 text-foreground">010-2470-8037</p>
              <p className="text-sm text-center text-foreground/60">평일 09:00 - 18:00</p>
            </div>

            {/* 제휴/제안 */}
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-gray-100">
                  <Mail className="w-8 h-8 text-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4 text-foreground">제휴/제안</h3>
              <p className="text-xl font-bold text-center mb-2 text-foreground break-all">digifree@naver.com</p>
              <p className="text-sm text-center text-foreground/60">24시간 접수 가능</p>
            </div>
          </div>

          {/* Company Information */}
          <div className="bg-white rounded-lg p-8 shadow-sm max-w-3xl mx-auto">
            <div className="flex items-start gap-3 mb-6">
              <div className="p-2 rounded-full bg-gray-100 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-foreground">회사 정보</h3>
            </div>
            <div className="space-y-3 ml-11">
              <p className="text-foreground/80">
                <span className="font-semibold">대표자:</span> 엄 진 우
              </p>
              <p className="text-foreground/80">
                <span className="font-semibold">상호명:</span> 디지프리아이엔티(주)
              </p>
              <p className="text-foreground/80">
                <span className="font-semibold">주소:</span> 서울특별시 강북구 인수봉로 160 2층
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
