import { Link } from 'react-router-dom'
import './RouteNotFound.css'
import React from 'react'

const RouteNotFound = () => {
  return (
    <div className='route-not-found'>
      <div className='error-container'>
        <div className='error-code'>404</div>
        <h1 className='error-title'>Page Not Found</h1>
        <p className='error-message'>
          Oops! The page you're looking for doesn't exist. It might have been
          moved or deleted.. or it may have never existed...
        </p>
        <Link to='/' className='back-home-btn'>
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default RouteNotFound
