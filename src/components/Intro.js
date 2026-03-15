import React from 'react'
import { motion } from 'framer-motion'

const Intro = () => {
  return (
    <motion.div
      id='intro-section'
      className='flex flex-col items-center text-center space-y-6 mb-16 relative pt-8'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.img
        src={process.env.PUBLIC_URL + '/images/self_portrait.png'}
        alt='Self Portrait'
        className='w-48 h-48 md:w-64 md:h-64 rounded-full shadow-2xl glassmorphism object-cover ring-4 ring-white/20'
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      />
      <div className='relative bg-opacity-30 glassmorphism backdrop-blur-md p-8 rounded-2xl max-w-3xl'>
        <h1 id='intro' className='text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'>
          Petra Michael
        </h1>
        <p className='text-lg md:text-xl text-gray-200 leading-relaxed'>
          Passionate software developer and researcher from Indonesia with experience in building cross-platform applications and secure, data-driven solutions. Having experience in full-stack development using Flutter, Python, and JavaScript/React, as well as embedded and smart card systems leveraging APDU communication and JavaCard technologies. Able to implement post-quantum cryptography and adhering to security and compliance standards under NDA. Committed to delivering high-performance software with robust security practices, following industry and proprietary standards in confidential environments.
        </p>
      </div>
    </motion.div>
  )
}

export default Intro
