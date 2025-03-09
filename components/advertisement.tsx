import Image from "next/image"
import Link from "next/link"

export function Advertisement() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-gradient-to-r from-amber-50 to-red-50 p-1">
      <div className="absolute -right-4 -top-4 rounded-full bg-[#B22222] px-2 py-1 text-xs font-bold text-white rotate-12">
        বিজ্ঞাপন
      </div>
      <Link href="#" className="block overflow-hidden rounded-lg">
        <div className="p-4 text-center">
          <h3 className="text-xl font-bold text-[#B22222]">নতুন পোকেমন গো প্লাস!</h3>
          <p className="mt-2 text-sm">আপনার পোকেমন যাত্রা এখন আরও রোমাঞ্চকর</p>
          <div className="mt-4 flex justify-center">
            <Image
              src="/placeholder.svg?height=150&width=300"
              alt="Pokemon Go Plus Advertisement"
              width={300}
              height={150}
              className="h-auto max-w-full rounded-md"
            />
          </div>
          <div className="mt-4">
            <span className="inline-block rounded-full bg-[#B22222] px-4 py-2 text-sm font-medium text-white hover:bg-[#8B0000] transition-colors">
              এখনই কিনুন
            </span>
          </div>
        </div>
      </Link>
    </div>
  )
}

