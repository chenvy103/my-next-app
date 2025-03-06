'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

// ----------------------------------------------------------------------

// throw new Error()
export default function Error({
  error,
  reset,
}: {
  error?: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
  return (
    <div className="text-center">
      <h2>Something went wrong!</h2>
      <button
        className='btn btn-error'
        onClick={
          // Attempt to recover by trying to re-render the invoices route
          () => reset()
        }
      >
        Try again
      </button>
    </div>
  )
}