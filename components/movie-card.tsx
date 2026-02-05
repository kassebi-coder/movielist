"use client"

import Image from "next/image"
import { Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Movie } from "@/types/movie"

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-[2/3] w-full">
        <Image
          src={movie.posterURL || "/placeholder.svg"}
          alt={movie.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-1 text-lg">{movie.title}</CardTitle>
          <Badge variant="secondary" className="flex shrink-0 items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
            {movie.rating.toFixed(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription className="line-clamp-3">{movie.description}</CardDescription>
      </CardContent>
    </Card>
  )
}
