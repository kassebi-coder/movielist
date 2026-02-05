"use client"

import { Search, Star } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface FilterProps {
  titleFilter: string
  ratingFilter: number
  onTitleChange: (value: string) => void
  onRatingChange: (value: number) => void
}

export function Filter({
  titleFilter,
  ratingFilter,
  onTitleChange,
  onRatingChange,
}: FilterProps) {
  return (
    <div className="flex flex-col gap-6 rounded-lg border bg-card p-4 sm:flex-row sm:items-end">
      <div className="flex-1 space-y-2">
        <Label htmlFor="title-filter" className="text-sm font-medium">
          Search by Title
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="title-filter"
            type="text"
            placeholder="Search movies..."
            value={titleFilter}
            onChange={(e) => onTitleChange(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>
      <div className="flex-1 space-y-2">
        <Label className="flex items-center gap-2 text-sm font-medium">
          <Star className="h-4 w-4" />
          Minimum Rating: {ratingFilter.toFixed(1)}
        </Label>
        <Slider
          value={[ratingFilter]}
          onValueChange={(values) => onRatingChange(values[0])}
          max={10}
          min={0}
          step={0.5}
          className="py-2"
        />
      </div>
    </div>
  )
}
