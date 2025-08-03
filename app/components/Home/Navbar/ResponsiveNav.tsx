"use client"
import React, { useState } from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'

const ResponsiveNav = () => {
    const [showNav,setShowNav] = useState(false)
  return (
    <div>
      <Nav setShowNav={setShowNav} />
      <MobileNav showNav={showNav} setShowNav={setShowNav} />
    </div>
  );
}

export default ResponsiveNav