"use client"

import { useState } from "react"

import { NewsCard } from "@/components/news-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function CategoryTabs() {
  const [activeTab, setActiveTab] = useState("জাতীয়")

  const categories = {
    জাতীয়: [
      {
        title: "কান্টো সিটিতে নতুন পোকেমন সেন্টার উদ্বোধন হলো",
        content:
          "কান্টো সিটিতে একটি অত্যাধুনিক পোকেমন সেন্টার উদ্বোধন করা হয়েছে। এই সেন্টারে ট্রেনাররা তাদের পোকেমনদের চিকিৎসা করাতে পারবেন এবং বিভিন্ন প্রশিক্ষণ সুবিধা পাবেন।",
        category: "জাতীয়",
        image: "/placeholder.svg?height=200&width=350",
        date: "১৫ জুন, ২০২২",
      },
      {
        title: "পোকেমন লীগের নতুন নিয়মাবলী ঘোষণা করা হয়েছে",
        content:
          "পোকেমন লীগ কর্তৃপক্ষ আজ নতুন নিয়মাবলী ঘোষণা করেছে। এই নিয়মাবলী অনুসারে, ট্রেনারদের অবশ্যই কমপক্ষে ৬টি পোকেমন রাখতে হবে এবং লীগে অংশগ্রহণের জন্য একটি নতুন রেজিস্ট্রেশন প্রক্রিয়া চালু করা হয়েছে।",
        category: "জাতীয়",
        image: "/placeholder.svg?height=200&width=350",
        date: "১৪ জুন, ২০২২",
      },
    ],
    আন্তর্জাতিক: [
      {
        title: "জোহটো অঞ্চলে নতুন পোকেমন প্রজাতি আবিষ্কার",
        content:
          "জোহটো অঞ্চলের গবেষকরা একটি নতুন পোকেমন প্রজাতি আবিষ্কার করেছেন। এই নতুন প্রজাতিটি জল এবং বিদ্যুৎ উভয় ধরনের ক্ষমতা রাখে, যা পোকেমন জগতে একটি বিরল ঘটনা।",
        category: "আন্তর্জাতিক",
        image: "/placeholder.svg?height=200&width=350",
        date: "১৩ জুন, ২০২২",
      },
      {
        title: "আন্তর্জাতিক পোকেমন চ্যাম্পিয়নশিপ সিনোহ অঞ্চলে অনুষ্ঠিত হবে",
        content:
          "আগামী মাসে সিনোহ অঞ্চলে আন্তর্জাতিক পোকেমন চ্যাম্পিয়নশিপ অনুষ্ঠিত হবে। বিশ্বের সেরা পোকেমন ট্রেনাররা এই প্রতিযোগিতায় অংশগ্রহণ করবেন।",
        category: "আন্তর্জাতিক",
        image: "/placeholder.svg?height=200&width=350",
        date: "১২ জুন, ২০২২",
      },
    ],
    খেলাধুলা: [
      {
        title: "পিকাচু vs চারিজার্ড: শতাব্দীর সেরা ম্যাচ",
        content:
          "গতকাল অনুষ্ঠিত পোকেমন লীগের ফাইনালে পিকাচু চারিজার্ডকে পরাজিত করে চ্যাম্পিয়ন হয়েছে। এই ম্যাচটি পোকেমন ইতিহাসের অন্যতম সেরা ম্যাচ হিসেবে বিবেচিত হচ্ছে।",
        category: "খেলাধুলা",
        image: "/placeholder.svg?height=200&width=350",
        date: "১১ জুন, ২০২২",
      },
      {
        title: "পোকেমন জিমে নতুন জিম লিডার নিয়োগ দেওয়া হয়েছে",
        content:
          "ভারমিলিয়ন সিটি পোকেমন জিমে একজন নতুন জিম লিডার নিয়োগ দেওয়া হয়েছে। তিনি অগ্নি-ধরনের পোকেমন বিশেষজ্ঞ এবং তার নেতৃত্বে জিমটি নতুন চ্যালেঞ্জ পেশ করবে।",
        category: "খেলাধুলা",
        image: "/placeholder.svg?height=200&width=350",
        date: "১০ জুন, ২০২২",
      },
    ],
    বিনোদন: [
      {
        title: "পোকেমন: দ্য মুভি - নতুন সিনেমা আসছে আগামী মাসে",
        content:
          "পোকেমন ফ্র্যাঞ্চাইজির নতুন সিনেমা 'পোকেমন: দ্য মুভি' আগামী মাসে মুক্তি পাবে। এই সিনেমায় পিকাচু এবং তার ট্রেনারের নতুন অ্যাডভেঞ্চার দেখানো হবে।",
        category: "বিনোদন",
        image: "/placeholder.svg?height=200&width=350",
        date: "০৯ জুন, ২০২২",
      },
      {
        title: "পোকেমন সিম্ফনি অর্কেস্ট্রা কনসার্ট আয়োজন করা হবে",
        content:
          "আগামী সপ্তাহে কান্টো সিটিতে পোকেমন সিম্ফনি অর্কেস্ট্রা কনসার্ট আয়োজন করা হবে। এই কনসার্টে পোকেমন সিরিজের বিখ্যাত সংগীত পরিবেশন করা হবে।",
        category: "বিনোদন",
        image: "/placeholder.svg?height=200&width=350",
        date: "০৮ জুন, ২০২২",
      },
    ],
  }

  return (
    <Tabs defaultValue="জাতীয়" className="w-full" onValueChange={setActiveTab}>
      <TabsList className="mb-6 grid w-full grid-cols-4">
        {Object.keys(categories).map((category) => (
          <TabsTrigger
            key={category}
            value={category}
            className={`${activeTab === category ? "bg-[#B22222] text-white" : ""} data-[state=active]:bg-[#B22222] data-[state=active]:text-white`}
          >
            {category}
          </TabsTrigger>
        ))}
      </TabsList>
      {Object.entries(categories).map(([category, news]) => (
        <TabsContent key={category} value={category} className="mt-0">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {news.map((item, index) => (
              <NewsCard
                key={index}
                title={item.title}
                content={item.content}
                category={item.category}
                image={item.image}
                date={item.date}
              />
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}

