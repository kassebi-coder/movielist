"use client"

import { useState, useMemo } from "react"
import { Film } from "lucide-react"
import { MovieList } from "@/components/movie-list"
import { Filter } from "@/components/filter"
import { AddMovieForm } from "@/components/add-movie-form"
import type { Movie } from "@/types/movie"

const initialMovies: Movie[] = [
  {
    id: "1",
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterURL: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
    rating: 9.3,
  },
  {
    id: "2",
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterURL: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=400&h=600&fit=crop",
    rating: 9.0,
  },
  {
    id: "3",
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterURL: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
    rating: 8.8,
  },
  {
    id: "4",
    title: "Pulp Fiction",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    posterURL: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
    rating: 8.9,
  },
  {
    id: "5",
    title: "Forrest Gump",
    description: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
    posterURL: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
    rating: 8.8,
  },
  {
    id: "6",
    title: "The Matrix",
    description: "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
    posterURL: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&h=600&fit=crop",
    rating: 8.7,
  },
]

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>(initialMovies)
  const [titleFilter, setTitleFilter] = useState("")
  const [ratingFilter, setRatingFilter] = useState(0)

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase())
      const matchesRating = movie.rating >= ratingFilter
      return matchesTitle && matchesRating
    })
  }, [movies, titleFilter, ratingFilter])

  const handleAddMovie = (movieData: Omit<Movie, "id">) => {
    const newMovie: Movie = {
      ...movieData,
      id: Date.now().toString(),
    }
    setMovies((prev) => [newMovie, ...prev])
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Film className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold tracking-tight">Movie Collection</h1>
            </div>
            <AddMovieForm onAddMovie={handleAddMovie} />
          </div>
          <p className="mt-2 text-muted-foreground">
            Browse and manage your favorite movies. Filter by title or minimum rating.
          </p>
        </header>

        <section className="mb-8">
          <Filter
            titleFilter={titleFilter}
            ratingFilter={ratingFilter}
            onTitleChange={setTitleFilter}
            onRatingChange={setRatingFilter}
          />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredMovies.length} of {movies.length} movies
            </p>
          </div>
          <MovieList movies={filteredMovies} />
        </section>
      </div>
    </main>
  )
}
