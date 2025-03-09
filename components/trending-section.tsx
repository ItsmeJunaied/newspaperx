import Link from "next/link"
import { TrendingUp } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export function TrendingSection() {
  const trendingTopics = [
    { title: "পোকেমন লীগ", count: "১২.৫K" },
    { title: "টিম রকেট", count: "৮.৩K" },
    { title: "পিকাচু", count: "৭.১K" },
    { title: "মিউটু", count: "৬.৯K" },
    { title: "কান্টো", count: "৫.২K" },
  ]

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-[#B22222]" />
        <h3 className="text-lg font-bold">ট্রেন্ডিং টপিক</h3>
      </div>
      <div className="space-y-3">
        {trendingTopics.map((topic, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
              <Link href="#" className="font-medium hover:text-[#B22222] transition-colors">
                {topic.title}
              </Link>
            </div>
            <Badge variant="outline" className="bg-gray-50">
              {topic.count}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}

