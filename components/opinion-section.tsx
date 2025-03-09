import Image from "next/image"
import Link from "next/link"

import { Separator } from "@/components/ui/separator"

export function OpinionSection() {
  const opinions = [
    {
      title: "পোকেমন ট্রেনিং: আধুনিক পদ্ধতি বনাম ঐতিহ্যবাহী পদ্ধতি",
      author: "প্রফেসর ওক",
      avatar: "/placeholder.svg?height=50&width=50",
    },
    {
      title: "পোকেমন লীগের ভবিষ্যৎ: নতুন নিয়ম এবং প্রতিযোগিতা",
      author: "ব্রক",
      avatar: "/placeholder.svg?height=50&width=50",
    },
    {
      title: "পোকেমন মাস্টার হওয়ার জন্য প্রয়োজনীয় ৫টি গুণ",
      author: "মিসটি",
      avatar: "/placeholder.svg?height=50&width=50",
    },
  ]

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-xl font-bold">মতামত</h3>
      <div className="space-y-4">
        {opinions.map((opinion, index) => (
          <div key={index} className="group">
            <div className="flex items-start gap-3">
              <Image
                src={opinion.avatar || "/placeholder.svg"}
                alt={opinion.author}
                width={50}
                height={50}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-medium group-hover:text-[#B22222] transition-colors">
                  <Link href="#">{opinion.title}</Link>
                </h4>
                <p className="mt-1 text-sm text-gray-500">লেখক: {opinion.author}</p>
              </div>
            </div>
            {index < opinions.length - 1 && <Separator className="my-4" />}
          </div>
        ))}
      </div>
      <div className="mt-4 text-center">
        <Link href="#" className="text-sm font-medium text-[#B22222] hover:underline">
          সব মতামত দেখুন →
        </Link>
      </div>
    </div>
  )
}

