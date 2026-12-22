import React from 'react'
import { serviceArea } from '@/lib/site'
import Link from 'next/link'

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center rounded p-10 bg-base-300">
        <p>
          Landscaping Services & Landscape Design in {serviceArea}.{" "}
          <a className='underline' href="tel:+16107622705">(610) 762-2705</a>
          {" · "}
          <a className='underline' href="mailto:office@carmelolandscaping.com">office@carmelolandscaping.com</a>
        </p>
        <aside>
          <p>© 2026 Carmelo&apos;s Landscaping LLC. All rights reserved.</p>
          <p><Link className='underline' href="/privacy">Privacy Policy</Link> · <Link className='underline' href="/terms">Terms of Service</Link></p>
        </aside>
      </footer>
    </div>
  )
}

export default Footer
