import Image from "next/image"
import Link from "next/link"
import { Play } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export function VideoSection() {
  const videos = [
    {
      title: "পিকাচু vs চারিজার্ড: সেরা যুদ্ধের হাইলাইটস",
      thumbnail: "/placeholder.svg?height=200&width=350",
      duration: "৫:২৩",
      category: "খেলা",
    },
    {
      title: "কান্টো অঞ্চলে নতুন আবিষ্কৃত পোকেমন",
      thumbnail: "/placeholder.svg?height=200&width=350",
      duration: "৩:৪৫",
      category: "বিজ্ঞান",
    },
    {
      title: "পোকেমন মাস্টার কীভাবে হবেন: টিপস এবং ট্রিকস",
      thumbnail: "/placeholder.svg?height=200&width=350",
      duration: "৮:১২",
      category: "টিউটোরিয়াল",
    },
  ]

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-bold">ভিডিও গ্যালারি</h3>
        <Link href="#" className="text-sm font-medium text-[#B22222] hover:underline">
          সব ভিডিও দেখুন →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {videos.map((video, index) => (
          <div key={index} className="group relative overflow-hidden rounded-lg">
            <Image
              src={video.thumbnail || "/placeholder.svg"}
              alt={video.title}
              width={350}
              height={200}
              className="h-[160px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#B22222]/90 text-white">
                <Play className="h-5 w-5" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
              <Badge className="mb-1 bg-[#B22222]">{video.category}</Badge>
              <h4 className="text-sm font-medium line-clamp-2">{video.title}</h4>
            </div>
            <div className="absolute right-2 top-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
              {video.duration}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

