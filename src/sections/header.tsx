import React from 'react'
import Logo from '../assets/protoabuelo_logo.jpg'

export default function Header() {
  return (
    <section className='flex justify-between fixed top-0 left-0 w-full z-50 bg-transparent'>
      <div className="px-4">
        <div className='relative group'>
          <div className='w-13 h-13 p-1 rounded-full overflow-hidden bg-white flex items-center justify-center m-4 border border-accent'>
            <img src={Logo} alt="Protoabuelo Logo" className='w-full h-full object-contain' />
          </div>
          <div className='absolute -bottom-28.25 left-2 bg-white-2 z-10 px-4 py-3  flex-col gap-2 items-center justify-center hidden group-hover:flex '>
            <a href="#banner" className='font-semiboldtext-[14px] font-serif text-accent'> Banner</a>
            <a href="#galeria" className='font-semiboldtext-[14px] font-serif text-accent'> Galeria</a>
            <a href="#extra" className='font-semiboldtext-[14px] font-serif text-accent'> Extra</a>
          </div>
        </div>
      </div>

    </section>
  )
}
