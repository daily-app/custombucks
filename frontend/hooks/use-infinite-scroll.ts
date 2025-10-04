"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import type React from "react"

interface UseInfiniteScrollOptions<T> {
  fetchData: (page: number, limit: number) => Promise<{
    data: T[]
    hasMore: boolean
    total: number
  }>
  limit?: number
}

interface UseInfiniteScrollReturn<T> {
  data: T[]
  loading: boolean
  error: string | null
  hasMore: boolean
  total: number
  loadMore: () => void
  reset: () => void
  isLoadingMore: boolean
  loadMoreRef: React.RefObject<HTMLDivElement>
}

export function useInfiniteScroll<T>({
  fetchData,
  limit = 12,
}: UseInfiniteScrollOptions<T>): UseInfiniteScrollReturn<T> {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)
  const isLoadingRef = useRef(false)

  const loadMore = useCallback(async () => {
    if (isLoadingRef.current || !hasMore) return

    isLoadingRef.current = true
    setIsLoadingMore(true)
    setError(null)

    try {
      const result = await fetchData(page, limit)
      
      setData(prev => [...prev, ...result.data])
      setHasMore(result.hasMore)
      setTotal(result.total)
      setPage(prev => prev + 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : "데이터를 불러오는 중 오류가 발생했습니다")
    } finally {
      setIsLoadingMore(false)
      isLoadingRef.current = false
    }
  }, [page, limit, hasMore, fetchData])

  const reset = useCallback(() => {
    setData([])
    setPage(1)
    setHasMore(true)
    setError(null)
    setTotal(0)
    isLoadingRef.current = false
  }, [])

  // 초기 데이터 로드
  useEffect(() => {
    const loadInitialData = async () => {
      if (data.length > 0) return

      try {
        setLoading(true)
        setError(null)

        const result = await fetchData(1, limit)
        
        setData(result.data)
        setHasMore(result.hasMore)
        setTotal(result.total)
        setPage(2)
      } catch (err) {
        setError(err instanceof Error ? err.message : "데이터를 불러오는 중 오류가 발생했습니다")
      } finally {
        setLoading(false)
      }
    }

    loadInitialData()
  }, [fetchData, limit])

  // Intersection Observer 설정
  useEffect(() => {
    if (typeof window === "undefined") return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const target = entries[0]
        if (target.isIntersecting && hasMore && !isLoadingRef.current) {
          loadMore()
        }
      },
      {
        threshold: 0.1,
        rootMargin: "100px",
      }
    )

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current)
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [hasMore, loadMore])

  return {
    data,
    loading,
    error,
    hasMore,
    total,
    loadMore,
    reset,
    isLoadingMore,
    loadMoreRef,
  }
}