import React from 'react';
import { redirect, useNavigate } from 'react-router-dom';
import './_style.scss';
import { CustomButton } from '../../atoms/Button/Button';
import { WarningOutlined } from '@ant-design/icons';

const Error = ({ errorCode = '500', errorMessage = 'Something went wrong' }) => {

  const handleGoHome = () => {
    redirect('/');
  }

  const handleReload = () => {
    window.location.reload();
  }

  return (
    <div className="error-page">
      <div className="error-page__content">
        <div className="error-page__illustration">
          <div className="error-icon"><WarningOutlined /></div>
        </div>
        <h1 className="error-page__title">Oops! {errorMessage}</h1>
        <p className="error-page__description">
          We're sorry, but something went wrong on our end. 
          Our team has been notified and we're working to fix the issue.
        </p>
        <div className="error-page__tips">
          <h3>What you can try:</h3>
          <ul>
            <li>Refresh the page</li>
            <li>Check your internet connection</li>
            <li>Clear your browser cache</li>
            <li>Try again in a few minutes</li>
          </ul>
        </div>
        <div className="error-page__actions">
          <CustomButton value="Reload Page" type="primary" onClick={handleReload} />
          <CustomButton value="Go Home" type="secondary" className="btn--secondary" onClick={handleGoHome} />
        </div>
      </div>
    </div>
  )
}

export default Error
