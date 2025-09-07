import React from 'react'
import { Link, useLocation } from 'react-router-dom'
function ErrorPage() {
    const {pathname} = useLocation()
   return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-6 py-12">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold text-gray-800 dark:text-white">404</h1>
        <div className="mt-4 text-xl text-gray-600 dark:text-gray-300 flex flex-col">
            "{pathname}"
          <span>Oops! The page you're looking for doesn't exist.</span>
        </div>
        <Link
          to="/"
          className="mt-6 inline-block px-6 py-3 text-lg font-semibold text-white bg-blue-500 rounded-lg shadow-md transition-all hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}

export default ErrorPage
