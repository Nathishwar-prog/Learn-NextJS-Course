
"use client";
import React from 'react'

interface ErrorProps {
  error: Error;
  reset: () => void;
}
const Error:React.FC<ErrorProps> = ({error,reset}:ErrorProps) => {
  return (
    <div>
        <h2>Something went wrong!</h2>
        <p>{error.message}</p>
        <button onClick={reset}>Try again</button>
    </div>
  )
}

export default Error