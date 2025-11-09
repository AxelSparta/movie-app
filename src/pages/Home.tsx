import { useEffect, useState } from 'react'
import { MovieList } from '../components/MovieList'
import { Pagination } from '../components/Pagination'
import { ScrollToTopButton } from '../components/ScrollToTop'
import { Spinner } from '../components/Spinner'
import { useDebounce } from '../hooks/useDebounce'
import { useMovies } from '../hooks/useMovies'
import { SearchIcon } from '../icons/Search'

export function Home () {
  const [query, setQuery] = useState('')
  const debounceQuery = useDebounce(query, 300)

  useEffect(() => {
    handleSearch(debounceQuery)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceQuery])

  const {
    movies,
    error,
    loading,
    totalPages,
    actualPage,
    query: moviesQuery,
    handleChangePage,
    handleSearch
  } = useMovies()

  return (
    <>
      <div className='container p-2 mx-auto'>
        <img className='mx-auto' src='/hero.png' alt='Hero poster' />
        <h1 className='text-3xl sm:text-4xl font-extrabold text-center'>
          Encuentra todas tus{' '}
          <span className='bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text text-wrap'>
            películas favoritas
          </span>
        </h1>
      </div>
      <form onSubmit={e => e.preventDefault()} className='flex justify-center'>
        <input
          type='search'
          name='search'
          placeholder='Avengers, The Hulk, Spiderman...'
          className='w-96 p-2 border rounded-l-xl border-r-0'
          defaultValue={moviesQuery}
          onChange={e => setQuery(e.target.value)}
        />
        <button
          type='submit'
          className='p-2 border rounded-tr-xl rounded-br-xl hover:bg-slate-200 cursor-pointer dark:hover:bg-slate-800'
        >
          <SearchIcon />
        </button>
      </form>
      {loading ? (
        <Spinner />
      ) : error.error ? (
        <p>{error.message}</p>
      ) : (
        <>
          <MovieList moviesList={movies} />
          <Pagination
            totalPages={totalPages}
            actualPage={actualPage}
            handlePageChange={handleChangePage}
          />
        </>
      )}
      <ScrollToTopButton />
    </>
  )
}
