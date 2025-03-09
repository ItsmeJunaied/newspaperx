"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

// Bengali menu data from the JSON
const menuData = {
  ড্যাশবোর্ড: {
    বাংলাদেশ: ["রাজধানী", "জেলা", "প্রবাস", "পরিবেশ", "অপরাধ", "বাংলাদেশ"],
    বিশ্ব: [
      "ভারত",
      "পাকিস্তান",
      "চীন",
      "মধ্যপ্রাচ্য",
      "যুক্তরাষ্ট্র",
      "এশিয়া",
      "ইউরোপ",
      "আফ্রিকা",
      "লাতিন আমেরিকা",
      "মার্কিন নির্বাচন",
      "বিশ্ব",
    ],
    মতামত: ["সম্পাদকীয়", "কলাম", "সাক্ষাৎকার", "স্মরণ", "প্রতিক্রিয়া", "চিঠি", "মতামত"],
    বাণিজ্য: [
      "শেয়ারবাজার",
      "ব্যাংক",
      "শিল্প",
      "অর্থনীতি",
      "বিশ্ববাণিজ্য",
      "বিশ্লেষণ",
      "আপনার টাকা",
      "উদ্যোক্তা",
      "করপোরেট সংবাদ",
      "বাজেট ২০২৪-২৫",
      "বাণিজ্য",
    ],
    বিনোদন: ["টেলিভিশন", "ওটিটি", "ঢালিউড", "টালিউড", "বলিউড", "হলিউড", "বিশ্ব চলচ্চিত্র", "গান", "নাটক", "আলাপন", "বিনোদন"],
    জীবনযাপন: ["ভ্রমণ", "সম্পর্ক", "সুস্থতা", "রাশিফল", "ফ্যাশন", "স্টাইল", "রূপচর্চা", "গৃহসজ্জা", "রসনা", "কেনাকাটা", "জীবনযাপন"],
    চাকরি: ["খবর", "নিয়োগ", "পরামর্শ", "সাক্ষাৎকার", "চাকরি"],
    খেলা: ["ক্রিকেট", "ফুটবল", "টেনিস", "অন্য খেলা", "সাক্ষাৎকার", "ফটো ফিচার", "কুইজ", "খেলা"],
    প্রযুক্তি: ["গ্যাজেট", "টিপস", "বিজ্ঞান", "অটোমোবাইল", "সাইবার–জগৎ", "ফ্রিল্যান্সিং", "এআই", "প্রযুক্তি"],
    শিক্ষা: ["ভর্তি", "পরীক্ষা", "বৃত্তি", "পড়াশোনা", "উচ্চশিক্ষা", "ক্যাম্পাস", "শিক্ষা"],
    ধর্ম: ["ইসলাম", "সনাতন", "বৌদ্ধ", "খ্রিষ্টান", "ধর্ম"],
    "অন্য আলো": [
      "কবিতা",
      "গল্প",
      "নিবন্ধ",
      "বইপত্র",
      "শিল্পকলা",
      "সাক্ষাৎকার",
      "ভ্রমণ",
      "অন্যান্য",
      "অনুবাদ",
      "মুক্ত গদ্য",
      "শিশু-কিশোর",
      "অন্য আলো",
    ],
    আরও: ["গোলটেবিল", "বিশেষ সংখ্যা", "অনলাইন ভোট", "প্রতিষ্ঠাবার্ষিকী", "ক্যালেন্ডার", "আরও"],
  },
}

export function NavMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  return (
    <div className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto">
        <nav className="relative">
          <ul className="flex flex-wrap">
            {Object.keys(menuData.ড্যাশবোর্ড).map((category) => (
              <li key={category} className="relative">
                <button
                  className={`flex items-center gap-1 px-4 py-3 text-sm font-medium transition-colors hover:bg-gray-50 hover:text-[#B22222] ${
                    activeMenu === category ? "text-[#B22222]" : ""
                  }`}
                  onClick={() => setActiveMenu(activeMenu === category ? null : category)}
                  onMouseEnter={() => setActiveMenu(category)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  {category}
                  <ChevronDown className="h-4 w-4" />
                </button>

                {activeMenu === category && (
                  <div
                    className="absolute left-0 top-full z-50 min-w-[250px] rounded-b-md border border-t-0 bg-white p-4 shadow-lg"
                    onMouseEnter={() => setActiveMenu(category)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {menuData.ড্যাশবোর্ড[category as keyof typeof menuData.ড্যাশবোর্ড].map((item) => (
                        <Link
                          key={item}
                          href="#"
                          className="rounded-md px-3 py-2 text-sm transition-colors hover:bg-[#B22222]/10 hover:text-[#B22222]"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}

