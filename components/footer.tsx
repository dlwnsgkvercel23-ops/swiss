import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Logo Section */}
          <div className="flex flex-col items-center md:items-start">
            <div className="relative w-32 h-16 mb-4 bg-white rounded-full p-3 flex items-center justify-center">
              <Image src="/swiss-military-logo-new.png" alt="Swiss Military Logo" fill className="object-contain" />
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold mb-4">연락처</h3>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-gray-300">CS/AS문의:</span> <span className="text-white">02-998-8037</span>
              </p>
              <p>
                <span className="text-gray-300">업무 문의:</span> <span className="text-white">010-2470-8037</span>
              </p>
              <p>
                <span className="text-gray-300">제휴/제안:</span> <span className="text-white">digifree@naver.com</span>
              </p>
            </div>
          </div>

          {/* Company Information */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold mb-4">회사정보</h3>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-gray-300">대표자:</span> 엄 진 우
              </p>
              <p>
                <span className="text-gray-300">상호명:</span> 디지프리아이엔티(주)
              </p>
              <p className="text-gray-300">
                <span className="block">주소:</span>
                <span className="block mt-1">서울특별시 강북구 인수봉로 160 2층</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-sm text-gray-400">© 2025 디지프리아이엔티(주). All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
