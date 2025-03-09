import Image from "next/image"
import Link from "next/link"
import { CalendarDays, Clock } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface NewsCardProps {
  title: string
  content: string
  category?: string
  image?: string
  imageAlt?: string
  showReadMore?: boolean
  date?: string
  time?: string
  featured?: boolean
}

export function NewsCard({
  title,
  content,
  category,
  image,
  imageAlt = "খবরের ছবি",
  showReadMore = true,
  date,
  time,
  featured = false,
}: NewsCardProps) {
  return (
    <div
      className={`group overflow-hidden rounded-lg border ${featured ? "border-[#B22222]/20 bg-[#B22222]/5" : "border-gray-200"}`}
    >
      {image && (
        <div className="overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={imageAlt}
            width={600}
            height={400}
            className="h-[200px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}
      <div className="p-4">
        {category && (
          <Badge variant="outline" className="mb-2 border-[#B22222] bg-[#B22222]/10 text-[#B22222]">
            {category}
          </Badge>
        )}
        <h3 className="text-lg font-bold group-hover:text-[#B22222] transition-colors duration-200">{title}</h3>
        <p className="mt-2 text-gray-700 text-sm line-clamp-3">{content}</p>

        {(date || time) && (
          <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
            {date && (
              <div className="flex items-center gap-1">
                <CalendarDays className="h-3 w-3" />
                <span>{date}</span>
              </div>
            )}
            {time && (
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{time}</span>
              </div>
            )}
          </div>
        )}

        {showReadMore && (
          <div className="mt-3">
            <Link
              href="#"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#B22222] transition-all duration-200 hover:gap-2"
            >
              আরও পড়ুন <span className="text-xs">→</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export function SidebarNewsItem({ title, date }: { title: string; date?: string }) {
  return (
    <div className="group">
      <div className="flex items-start gap-2">
        <div className="mt-1 h-2 w-2 rounded-full bg-[#B22222]"></div>
        <div>
          <h3 className="font-medium group-hover:text-[#B22222] transition-colors duration-200">
            <Link href="#">{title}</Link>
          </h3>
          {date && <p className="text-xs text-gray-500">{date}</p>}
        </div>
      </div>
      <Separator className="my-3" />
    </div>
  )
}

export function FeaturedNewsCard({ title, image, category }: { title: string; image: string; category: string }) {
  return (
    <div className="group relative overflow-hidden rounded-lg">
      <Image
        src={image || "/placeholder.svg"}
        alt={title}
        width={800}
        height={500}
        className="h-[300px] w-full object-cover brightness-75 transition-all duration-500 group-hover:brightness-90 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
        <Badge className="mb-2 w-fit bg-[#B22222] hover:bg-[#B22222]/90">{category}</Badge>
        <h2 className="text-2xl font-bold">{title}</h2>
        <Link
          href="#"
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-white/90 transition-all duration-200 hover:gap-2 hover:text-white"
        >
          আরও পড়ুন <span className="text-xs">→</span>
        </Link>
      </div>
    </div>
  )
}

