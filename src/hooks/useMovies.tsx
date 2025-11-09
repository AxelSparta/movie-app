import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { fetchMovies } from '../services/movies'
import type { ErrorMovies, Movie } from '../types/types'

export function useMovies () {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<ErrorMovies>({
    message: '',
    error: false
  })
  const [query, setQuery] = useState('')
  const [actualPage, setActualPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [searchParams, setSearchParams] = useSearchParams()

  const searchMovies = useCallback(
    ({ page, query }: { page: number; query: string }) => {
      setLoading(true)
      fetchMovies(page ?? actualPage, query ?? '')
        .then(data => {
          if (data.error) {
            setError({
              message: data.errorMessage,
              error: data.error
            })
          } else {
            setMovies(data.results)
            setTotalPages(data.totalPages)
          }
        })
        .finally(() => {
          setLoading(false)
        })
    },
    [actualPage]
  )

  // Inicializa el estado con los valores de la URL
  useEffect(() => {
    console.log('USEEFFECT FIRST LOAD')
    const queryFromUrl = searchParams.get('q') || ''
    const pageFromUrl = Number(searchParams.get('page')) || 1

    if (queryFromUrl) setQuery(queryFromUrl)
    if (pageFromUrl) setActualPage(pageFromUrl)

    searchMovies({ page: pageFromUrl, query: queryFromUrl })

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleChangePage = (newPage: number) => {
    setActualPage(newPage)
    searchMovies({ page: newPage, query })
  }

  const handleSearch = (newQuery: string) => {
    setQuery(newQuery)
    setActualPage(1)
    searchMovies({ page: 1, query: newQuery })
  }

  // Sincroniza los cambios con la URL
  useEffect(() => {
    // seteando los parámetros en la URL
    const params: Record<string, string> = {}
    if (query) params.q = query
    if (actualPage) params.page = actualPage.toString()

    setSearchParams(params)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, actualPage])

  return {
    movies,
    loading,
    error,
    totalPages,
    actualPage,
    query,
    handleChangePage,
    handleSearch
  }
}
