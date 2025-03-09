"use client"

import type React from "react"

import { useState } from "react"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function SearchBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would implement search functionality here
    console.log("Searching for:", searchQuery)
    // For demo purposes, let's show an alert
    alert(`আপনি অনুসন্ধান করছেন: ${searchQuery}`)
    setIsOpen(false)
    setSearchQuery("")
  }

  return (
    <div className="relative">
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setIsOpen(false)}
        >
          <div className="w-full max-w-md rounded-lg bg-white p-4 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSearch} className="relative">
              <Input
                type="text"
                placeholder="অনুসন্ধান করুন..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-[#B22222] pr-10 focus-visible:ring-[#B22222]"
                autoFocus
              />
              <Button type="submit" size="sm" className="absolute right-1 top-1 bg-[#B22222] hover:bg-[#8B0000]">
                <Search className="h-4 w-4" />
              </Button>
            </form>
            <div className="mt-4">
              <h3 className="mb-2 text-sm font-medium text-gray-500">জনপ্রিয় অনুসন্ধান</h3>
              <div className="flex flex-wrap gap-2">
                {["খেলা", "রাজনীতি", "করোনাভাইরাস", "শিক্ষা", "চাকরি", "পোকেমন"].map((term) => (
                  <Button
                    key={term}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => {
                      setSearchQuery(term)
                      // Auto submit after a short delay
                      setTimeout(() => {
                        handleSearch({ preventDefault: () => {} } as React.FormEvent)
                      }, 300)
                    }}
                  >
                    {term}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(true)}
          className="rounded-full hover:bg-[#B22222]/10"
        >
          <Search className="h-5 w-5" />
        </Button>
      )}
    </div>
  )
}

