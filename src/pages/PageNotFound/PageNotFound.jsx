import React from 'react'
import { redirect, useNavigate } from 'react-router-dom'
import './_style.scss'
import { CustomButton } from '../../atoms/Button/Button'

const PageNotFound = () => {
  const handleGoHome = () => {
    redirect('/')
  }

  const handleGoBack = () => {
    redirect(-1)
  }

  return (
    <div className="page-not-found">
      <div className="page-not-found__content">
        <div className="page-not-found__illustration">
          <div className="error-number">404</div>
        </div>
        <h1 className="page-not-found__title">Oops! Page Not Found</h1>
        <p className="page-not-found__description">
          The page you're looking for seems to have wandered off into space. 
          Don't worry, let's get you back on track!
        </p>
        <div className="page-not-found__actions">
          <CustomButton value="Go Home" type="primary" onClick={handleGoHome} />
          <CustomButton value="Go Back" type="default" onClick={handleGoBack} />
        </div>
      </div>
    </div>
  )
}

export default PageNotFound
