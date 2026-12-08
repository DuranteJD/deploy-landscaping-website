import React from 'react'

const Hero = () => {
  return (
    <div>
      <div
  className="hero  h-[calc(100vh-4rem)]"
  style={{
    backgroundImage:
      "url('/hero-image.avif')",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-6 text-5xl font-bold">Carmelo's Landscaping</h1>
      <p className="mb-8">
        Landscaping Services & Landscape Design 
in Chester County, PA. <a className='underline' href="tel:+16107622705">(610) 762-2705</a>

      </p>   <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" ><button className="btn btn-primary sm:btn-lg rounded-none">Instant Quote</button></a>
    </div>
  </div>
</div>
    </div>
  )
}

export default Hero
