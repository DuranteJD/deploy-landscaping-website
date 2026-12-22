import React from 'react'
import { serviceArea } from '@/lib/site'
import Image from 'next/image'

const Hero = () => {
  return (
    <div>
      <div className="hero relative min-h-[calc(100vh-4rem)]">
        {/* Decorative backdrop: preloaded because it is the largest image on the page */}
        <Image
          src="/hardscaping.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="hero-overlay relative bg-neutral/70"></div>
        <div className="hero-content relative text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-6 text-5xl font-bold">Carmelo&apos;s Landscaping</h1>
            <p className="mb-8">
              Landscaping Services & Landscape Design in {serviceArea}.{" "}
              <a className='underline' href="tel:+16107622705">(610) 762-2705</a>
            </p>
            <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" className="btn btn-primary sm:btn-lg rounded-none">Instant Quote</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
