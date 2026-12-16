import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center rounded p-10 bg-base-300">
 <p>Landscaping Services & Landscape Design in Chester County, PA. <a className='underline' href="tel:+16107622705">(610) 762-2705</a></p>
  <aside>
    <p>Copyright © 2026 - All right reserved by Carmelo&apos;s landscaping services</p>
    <p><Link className='underline' href="/privacy">Privacy Policy</Link> · <Link className='underline' href="/terms">Terms of Service</Link></p>
  </aside>
</footer>
    </div>
  )
}

export default Footer
