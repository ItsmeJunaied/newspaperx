import Link from "next/link"
import { Newspaper, TrendingUp } from "lucide-react"

import { FeaturedNewsCard, NewsCard, SidebarNewsItem } from "@/components/news-card"

export function LatestNews() {
  const latestNews = [
    {
      title: "ঢাকায় নতুন মেট্রো রেল লাইন উদ্বোধন করলেন প্রধানমন্ত্রী",
      content:
        "রাজধানী ঢাকার যানজট কমাতে আজ সকালে নতুন মেট্রো রেল লাইনের উদ্বোধন করলেন প্রধানমন্ত্রী। এই লাইন উত্তরা থেকে মতিঝিল পর্যন্ত যাত্রীদের দ্রুত পরিবহন সেবা দেবে।",
      category: "রাজধানী",
      image: "/placeholder.svg?height=300&width=500",
      date: "১৫ জুন, ২০২২",
      time: "১০:৩০ AM",
    },
    {
      title: "বাংলাদেশ ক্রিকেট দল টি-টোয়েন্টি সিরিজে জয়ী",
      content:
        "বাংলাদেশ ক্রিকেট দল গতকাল অনুষ্ঠিত টি-টোয়েন্টি সিরিজের শেষ ম্যাচে জিম্বাবুয়েকে হারিয়ে সিরিজ জিতেছে। দলের অধিনায়ক শাকিব আল হাসান ম্যাচ সেরা হয়েছেন।",
      category: "খেলা",
      image: "/placeholder.svg?height=300&width=500",
      date: "১৪ জুন, ২০২২",
      time: "০৮:৪৫ PM",
      featured: true,
    },
    {
      title: "নতুন শিক্ষাবর্ষে সকল শিক্ষাপ্রতিষ্ঠানে বিনামূল্যে বই বিতরণ শুরু",
      content:
        "নতুন শিক্ষাবর্ষের শুরুতে সারাদেশের সকল প্রাথমিক ও মাধ্যমিক শিক্ষাপ্রতিষ্ঠানে বিনামূল্যে পাঠ্যপুস্তক বিতরণ শুরু হয়েছে। শিক্ষামন্ত্রী জানিয়েছেন, এবার মানসম্মত বই ছাপানো হয়েছে।",
      category: "শিক্ষা",
      image: "/placeholder.svg?height=300&width=500",
      date: "১২ জুন, ২০২২",
      time: "০৯:১৫ AM",
    },
  ]

  const sidebarNews = [
    { title: "সরকারি চাকরিতে কোটা পুনর্বহাল করার সিদ্ধান্ত নিয়েছে সরকার", date: "১৫ জুন, ২০২২" },
    { title: "আগামী সপ্তাহে দেশের বিভিন্ন অঞ্চলে বৃষ্টিপাতের সম্ভাবনা", date: "১৪ জুন, ২০২২" },
    { title: "রাজধানীতে গণপরিবহনের ভাড়া বৃদ্ধির প্রস্তাব", date: "১৩ জুন, ২০২২" },
    { title: "বাংলাদেশ ব্যাংক নতুন মুদ্রানীতি ঘোষণা করবে আগামীকাল", date: "১২ জুন, ২০২২" },
    { title: "ঢাকা বিশ্ববিদ্যালয়ে আন্তর্জাতিক সেমিনার অনুষ্ঠিত", date: "১১ জুন, ২০২২" },
  ]

  return (
    <div className="py-8 bg-gray-50">
      <div className="container mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-[#B22222]" />
            <h2 className="text-2xl font-bold">সর্বশেষ খবর</h2>
          </div>
          <Link href="#" className="text-sm font-medium text-[#B22222] hover:underline">
            সব খবর দেখুন →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="mb-6">
              <FeaturedNewsCard
                title="বাংলাদেশের অর্থনীতি ২০২৩ সালে ৬.৫% বৃদ্ধি পাবে বলে পূর্বাভাস দিয়েছে বিশ্বব্যাংক"
                image="/placeholder.svg?height=500&width=800"
                category="অর্থনীতি"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestNews.map((news, index) => (
                <NewsCard
                  key={index}
                  title={news.title}
                  content={news.content}
                  category={news.category}
                  image={news.image}
                  date={news.date}
                  time={news.time}
                  featured={news.featured}
                />
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[#B22222]" />
              <h3 className="text-lg font-bold">সংক্ষিপ্ত খবর</h3>
            </div>
            <div className="space-y-0">
              {sidebarNews.map((news, index) => (
                <SidebarNewsItem key={index} title={news.title} date={news.date} />
              ))}
            </div>

            <div className="mt-8">
              <div className="rounded-md bg-gradient-to-br from-[#B22222]/10 to-amber-50 p-4">
                <h4 className="mb-3 font-bold text-[#B22222]">আবহাওয়া আপডেট</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-md bg-white p-2 shadow-sm">
                    <span className="font-medium">ঢাকা</span>
                    <div className="flex items-center gap-2">
                      <span className="text-amber-500">☀️</span>
                      <span>৩২°C</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-white p-2 shadow-sm">
                    <span className="font-medium">চট্টগ্রাম</span>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">⛅</span>
                      <span>৩০°C</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-white p-2 shadow-sm">
                    <span className="font-medium">সিলেট</span>
                    <div className="flex items-center gap-2">
                      <span className="text-blue-500">🌧️</span>
                      <span>২৮°C</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-white p-2 shadow-sm">
                    <span className="font-medium">রাজশাহী</span>
                    <div className="flex items-center gap-2">
                      <span className="text-amber-500">☀️</span>
                      <span>৩৪°C</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

