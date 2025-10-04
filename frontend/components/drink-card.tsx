"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Coffee } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface DrinkCardProps {
  id: string
  title: string
  description: string
  image: string
  author: string
  basedrink: string
  category: string
  likes: number
  isLiked?: boolean
}

export function DrinkCard({
  id,
  title,
  description,
  image,
  author,
  basedrink,
  category,
  likes: initialLikes,
  isLiked: initialIsLiked = false,
}: DrinkCardProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked)
  const [likes, setLikes] = useState(initialLikes)

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isLiked) {
      setLikes(likes - 1)
      setIsLiked(false)
    } else {
      setLikes(likes + 1)
      setIsLiked(true)
    }
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-xl hover:shadow-primary/5 border-border/40">
      <Link href={`/drinks/${id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
        </div>

        <div className="space-y-1">
          <Link href={`/drinks/${id}`}>
            <h3 className="font-semibold text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Coffee className="h-3.5 w-3.5" />
          <span>{basedrink}</span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <span className="text-sm text-muted-foreground">{author}</span>
          <Button variant="ghost" size="sm" className={`gap-1.5 ${isLiked ? "text-primary" : ""}`} onClick={handleLike}>
            <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
            <span className="text-sm">{likes}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
