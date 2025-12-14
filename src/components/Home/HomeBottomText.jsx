import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='text-white text-[6.5vw] flex justify-center font-[font2] gap-5 '>
        <div className='border-2 leading-20 border-white flex items-baseline pt-10 pb-2 hover:border-[#D3FD50] hover:text-[#D3FD50] pl-15 pr-15 rounded-full w-auto justify-center'><Link to="/work">WORK</Link></div>
        <div className='border-2 leading-20 border-white flex items-baseline pt-10 pb-2 hover:border-[#D3FD50] hover:text-[#D3FD50] pl-15 pr-15 rounded-full w-auto justify-center'><Link to="/agency">AGENCY</Link></div>
    </div>
  )
}

export default HomeBottomText