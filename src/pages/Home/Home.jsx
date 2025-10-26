import React from 'react'
import './_style.scss'
import { CustomButton } from '../../atoms/Button/Button'

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">
            Welcome to <span className="highlight">Mallow Tech</span>
          </h1>
          <p className="hero__description">
            Crafting innovative digital solutions that transform businesses and drive success in the modern world
          </p>
          <div className="hero__cta">
            <CustomButton value="Getting Started" type="primary" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home