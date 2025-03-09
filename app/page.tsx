import Image from "next/image"
import Link from "next/link"
import { CalendarDays, Clock, FlameIcon as Fire } from "lucide-react"

import { Advertisement } from "@/components/advertisement"
import { CategoryTabs } from "@/components/category-tabs"
import { NavMenu } from "@/components/nav-menu"
import { OpinionSection } from "@/components/opinion-section"
import { SearchBar } from "@/components/search-bar"
import { TrendingSection } from "@/components/trending-section"
import { VideoSection } from "@/components/video-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { LatestNews } from "./latest-news"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white py-4 shadow-sm">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <div className="font-medium">BY Junaied Hossain</div>
              <div className="flex items-center gap-2">
                <span>Kanto</span>
                <span>•</span>
                <span>Unnova</span>
                <span>•</span>
                <span>Kalos</span>
              </div>
            </div>

            <div className="text-center">
              <h1 className="text-5xl font-bold tracking-tight text-[#B22222]">THE Techno DAILY</h1>
              <div className="mt-2 flex items-center justify-center gap-2">
                <Separator className="w-20" />
                <span className="text-lg font-medium text-[#B22222]">JUNE 28, 2022</span>
                <Separator className="w-20" />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <SearchBar />
              <Button className="bg-[#B22222] hover:bg-[#8B0000] transition-colors duration-300">
                SUBSCRIBE FOR <span className="ml-1 text-amber-300">$10</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <NavMenu />

      {/* Breaking News */}
      <div className="bg-[#B22222] py-2 text-white">
        <div className="container mx-auto flex items-center gap-4 overflow-hidden">
          <Badge className="shrink-0 bg-white text-[#B22222]">ব্রেকিং নিউজ</Badge>
          <div className="overflow-hidden whitespace-nowrap">
            <div className="animate-[marquee_20s_linear_infinite] inline-block">
              পোকেমন লীগের নতুন চ্যাম্পিয়ন ঘোষণা করা হয়েছে • পিকাচু নতুন ইভোলিউশন পেয়েছে • টিম রকেট আবারও পরাজিত হয়েছে • কান্টো অঞ্চলে
              নতুন পোকেমন আবিষ্কার
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto py-6">
        {/* Featured Articles */}
        <div className="grid grid-cols-12 gap-6 mb-8">
          {/* Left Article */}
          <div className="col-span-12 md:col-span-4">
            <div className="overflow-hidden rounded-lg bg-white shadow-md transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Mewtwo in a pokeball"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
                <Badge className="absolute left-3 top-3 bg-[#B22222]">প্রযুক্তি আজকে</Badge>
              </div>
              <div className="p-4">
                <h2 className="text-2xl font-bold hover:text-[#B22222] transition-colors duration-200">
                  <Link href="#">পোকেবল মূল্য মার্কিন যুক্তরাষ্ট্রে ২% বৃদ্ধি পেয়েছে: এখন সর্বকালের সর্বোচ্চ ২০$</Link>
                </h2>
                <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" />
                    <span>১৫ জুন, ২০২২</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>১০:৩০ AM</span>
                  </div>
                </div>
                <p className="mt-3 text-gray-700">
                  সংকটে থাকা মার্কিন যুক্তরাষ্ট্র পোকেবল মূল্য ২% বাড়িয়েছে, যার ফলে একটি পোকেবলের দাম ২০$ হয়েছে। এটি দুই মাসের মধ্যে তৃতীয়
                  মূল্য সংশোধন, কারণ দেশটি বৈদেশিক মুদ্রা সঞ্চয়ের মারাত্মক ঘাটতির কারণে দশকের মধ্যে সবচেয়ে খারাপ অর্থনৈতিক সংকটের মধ্যে
                  রয়েছে।
                </p>
                <div className="mt-4">
                  <Link
                    href="#"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#B22222] transition-all duration-200 hover:gap-2"
                  >
                    আরও পড়ুন <span className="text-xs">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Article */}
          <div className="col-span-12 md:col-span-5">
            <div className="overflow-hidden rounded-lg bg-white shadow-md transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 h-full">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=400&width=700"
                  alt="Team Rocket with Meowth"
                  width={700}
                  height={400}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute left-3 top-3">
                  <Badge className="bg-[#B22222]">এক্সক্লুসিভ</Badge>
                </div>
              </div>
              <div className="p-4">
                <h2 className="text-2xl font-bold hover:text-[#B22222] transition-colors duration-200">
                  <Link href="#">কুখ্যাত টিম রকেট জিগলি থাগস নামক নোটোরিয়াস গ্যাংয়ে যোগ দিতে চলেছে</Link>
                </h2>
                <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" />
                    <span>১৪ জুন, ২০২২</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>০৮:৪৫ PM</span>
                  </div>
                </div>
                <p className="mt-3 text-gray-700">
                  টিম রকেটের মুখপাত্র জেসি বৃহস্পতিবার জানিয়েছেন যে তারা অঞ্চলের সবচেয়ে কুখ্যাত গ্যাংয়ে যোগ দিতে কান্টো থেকে বেরিয়ে যাওয়ার
                  প্রস্তুতি নিচ্ছেন। এই সিদ্ধান্ত নেওয়ার পিছনে কারণ হিসেবে তিনি জানিয়েছেন যে তারা নতুন চ্যালেঞ্জ এবং সুযোগ খুঁজছেন।
                </p>
                <div className="mt-4">
                  <Link
                    href="#"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#B22222] transition-all duration-200 hover:gap-2"
                  >
                    আরও পড়ুন <span className="text-xs">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-12 md:col-span-3">
            <div className="rounded-lg bg-white p-4 shadow-md">
              <div className="flex items-center gap-2">
                <Fire className="h-5 w-5 text-[#B22222]" />
                <span className="text-lg font-bold">সাম্প্রতিক খবর</span>
              </div>

              <div className="mt-4 space-y-4">
                <div className="group">
                  <h3 className="font-bold group-hover:text-[#B22222] transition-colors">
                    <Link href="#">বুলবাসর ২০২৫ সালের বার্ষিক জলবায়ু পরিবর্তন সম্মেলনের আয়োজন করবে</Link>
                  </h3>
                  <Separator className="my-4" />
                </div>

                <div className="group">
                  <h3 className="font-bold group-hover:text-[#B22222] transition-colors">
                    <Link href="#">কাবুটপস বৃহস্পতিবার নেপালে দালাই লামার সাথে সাক্ষাৎ করবে</Link>
                  </h3>
                  <Separator className="my-4" />
                </div>

                <div className="group">
                  <h3 className="font-bold group-hover:text-[#B22222] transition-colors">
                    <Link href="#">জিগলি পাফ লন্ডনে দ্য ভয়েস ইউকে-২০২৪ এর অডিশনে অংশগ্রহণ করবে</Link>
                  </h3>
                  <Separator className="my-4" />
                </div>

                <Link
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#B22222] transition-all duration-200 hover:gap-2"
                >
                  আরও পড়ুন <span className="text-xs">→</span>
                </Link>
              </div>
            </div>

            <div className="mt-6">
              <Advertisement />
            </div>
          </div>
        </div>

        {/* Category Tabs Section */}
        <div className="mb-8 rounded-lg bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-2xl font-bold">বিভাগ অনুযায়ী খবর</h2>
          <CategoryTabs />
        </div>

        {/* Video and Opinion Section */}
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <VideoSection />
          </div>
          <div className="md:col-span-1">
            <OpinionSection />
          </div>
        </div>

        {/* Trending Section */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="md:col-span-3">
            <LatestNews />
          </div>
          <div className="md:col-span-1">
            <TrendingSection />
            <div className="mt-6">
              <div className="rounded-lg bg-white p-4 shadow-sm">
                <h3 className="mb-4 text-lg font-bold">আজকের পাঠক মতামত</h3>
                <div className="space-y-4">
                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-sm italic">
                      "পোকেমন লীগের নতুন নিয়ম সম্পর্কে আপনাদের প্রতিবেদন খুব তথ্যপূর্ণ ছিল। ধন্যবাদ!"
                    </p>
                    <p className="mt-2 text-right text-xs font-medium">- আশিক, ঢাকা</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-sm italic">"টিম রকেট সম্পর্কে আরও বিস্তারিত জানতে চাই। তাদের পরিকল্পনা কী?"</p>
                    <p className="mt-2 text-right text-xs font-medium">- রাফি, চট্টগ্রাম</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#B22222] py-8 text-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-xl font-bold">THE KANTO DAILY</h3>
              <p className="text-sm text-white/80">
                পোকেমন জগতের সর্বাধিক পঠিত সংবাদপত্র। ১৯৯৬ সাল থেকে আমরা পোকেমন সম্পর্কিত সর্বশেষ খবর প্রদান করে আসছি।
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold">প্রধান বিভাগ</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:underline">
                    জাতীয়
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline">
                    আন্তর্জাতিক
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline">
                    খেলাধুলা
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline">
                    বিনোদন
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline">
                    প্রযুক্তি
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold">যোগাযোগ</h4>
              <ul className="space-y-2 text-sm">
                <li>ঠিকানা: পোকেমন সেন্টার, কান্টো সিটি</li>
                <li>ফোন: ১২৩-৪৫৬-৭৮৯০</li>
                <li>ইমেইল: info@kantodaily.com</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold">আমাদের অনুসরণ করুন</h4>
              <div className="flex gap-4">
                <Link href="#" className="rounded-full bg-white/20 p-2 hover:bg-white/30">
                  FB
                </Link>
                <Link href="#" className="rounded-full bg-white/20 p-2 hover:bg-white/30">
                  TW
                </Link>
                <Link href="#" className="rounded-full bg-white/20 p-2 hover:bg-white/30">
                  IG
                </Link>
                <Link href="#" className="rounded-full bg-white/20 p-2 hover:bg-white/30">
                  YT
                </Link>
              </div>
              <div className="mt-4">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#B22222]">
                  নিউজলেটার সাবস্ক্রাইব করুন
                </Button>
              </div>
            </div>
          </div>
          <Separator className="my-6 bg-white/20" />
          <div className="text-center text-sm text-white/70">
            &copy; {new Date().getFullYear()} THE KANTO DAILY. সর্বস্বত্ব সংরক্ষিত।
          </div>
        </div>
      </footer>
    </div>
  )
}

