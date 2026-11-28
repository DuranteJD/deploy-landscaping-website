import React from 'react'

const Hero = () => {
  return (
    <div>
      <div
  className="hero  h-[calc(100vh-4rem)]"
  style={{
    backgroundImage:
      "url('/hero-image.webp')",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Carmelo's Landscaping</h1>
      <p className="mb-5">
        Keeping you Going
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
    </div>
  )
}

export default Hero
