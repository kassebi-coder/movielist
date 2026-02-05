"use client"

import React from "react"

import { useState } from "react"
import { Plus, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import type { Movie } from "@/types/movie"

interface AddMovieFormProps {
  onAddMovie: (movie: Omit<Movie, "id">) => void
}

export function AddMovieForm({ onAddMovie }: AddMovieFormProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [posterURL, setPosterURL] = useState("")
  const [rating, setRating] = useState(5)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim() || !posterURL.trim()) {
      return
    }

    onAddMovie({
      title: title.trim(),
      description: description.trim(),
      posterURL: posterURL.trim(),
      rating,
    })

    // Reset form
    setTitle("")
    setDescription("")
    setPosterURL("")
    setRating(5)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Movie
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Movie</DialogTitle>
            <DialogDescription>
              Fill in the details to add a new movie to your collection.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter movie title"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter movie description"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="posterURL">Poster URL *</Label>
              <Input
                id="posterURL"
                type="url"
                value={posterURL}
                onChange={(e) => setPosterURL(e.target.value)}
                placeholder="https://example.com/poster.jpg"
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                Rating: {rating.toFixed(1)}
              </Label>
              <Slider
                value={[rating]}
                onValueChange={(values) => setRating(values[0])}
                max={10}
                min={0}
                step={0.5}
                className="py-2"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Movie</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
