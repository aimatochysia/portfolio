import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className='mt-16 py-8'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col md:flex-row items-center justify-end gap-4'>
          <div className='text-gray-500 text-sm'>
            © {currentYear} All rights reserved
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
