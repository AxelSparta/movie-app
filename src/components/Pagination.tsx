import { NextIcon } from '../icons/Next'
import { PrevIcon } from '../icons/Prev'

export function Pagination ({
  totalPages,
  actualPage,
  handlePageChange
}: {
  totalPages: number
  actualPage: number
  handlePageChange: (page: number) => void
}) {
  const goToPrevPage = () => {
    if (actualPage === 1) return
    handlePageChange(actualPage - 1)
    window.scrollTo({ top: 500, behavior: 'smooth' })
  }
  const goToNextPage = () => {
    if (actualPage === totalPages) return
    handlePageChange(actualPage + 1)
    window.scrollTo({ top: 500, behavior: 'smooth' })
  }
  return (
    <div className='flex gap-2 justify-center py-10 items-center'>
      <button
        type='button'
        onClick={goToPrevPage}
        disabled={actualPage === 1}
        className='p-2 border rounded cursor-pointer active:hover:scale-110 transition-transform disabled:cursor-auto disabled:opacity-50'
      >
        <PrevIcon />
      </button>
      <span>{actualPage}</span>
      <button
        type='button'
        onClick={goToNextPage}
        disabled={actualPage === totalPages}
        className='p-2 border rounded cursor-pointer active:hover:scale-110 transition-transform disabled:cursor-auto disabled:opacity-50'
      >
        <NextIcon />
      </button>
    </div>
  )
}
