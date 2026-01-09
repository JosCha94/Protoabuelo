
import { useState, useRef, useEffect } from 'react';
import Logo from '../assets/protoabuelo_logo.jpg';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Cerrar menú al hacer clic fuera en móvil
  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        logoRef.current &&
        !logoRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className='flex justify-between fixed top-0 left-0 md:w-full z-50 bg-transparent'>
      <div className="md:px-4 px-0">
        <div className='relative group'>
          {/* Logo: hover en desktop, click en móvil */}
          <div
            ref={logoRef}
            className='w-13 h-13 p-1 rounded-full overflow-hidden bg-white flex items-center justify-center m-4 border border-accent md:cursor-pointer'
            onClick={() => setMenuOpen((open) => !open)}
          >
            <img src={Logo} alt="Protoabuelo Logo" className='w-full h-full object-contain' />
          </div>
          {/* Menú: hover en desktop, visible por estado en móvil */}
          <div
            ref={menuRef}
            className={
              'absolute -bottom-28.25 left-2 bg-white-2 z-10 px-4 py-3 flex-col gap-2 items-center justify-center ' +
              'md:hidden ' +
              (menuOpen ? 'flex' : 'hidden')
            }
          >
            <a href="#banner" className='font-semiboldtext-[14px] font-serif text-accent'> Banner</a>
            <a href="#galeria" className='font-semiboldtext-[14px] font-serif text-accent'> Galeria</a>
            <a href="#extra" className='font-semiboldtext-[14px] font-serif text-accent'> Extra</a>
          </div>
          {/* Menú para desktop (hover) */}
          <div className='absolute -bottom-28.25 left-2 bg-white-2 z-10 px-4 py-3 flex-col gap-2 items-center justify-center hidden md:group-hover:flex transition-all'>
            <a href="#banner" className='font-semiboldtext-[14px] font-serif text-accent'> Banner</a>
            <a href="#galeria" className='font-semiboldtext-[14px] font-serif text-accent'> Galeria</a>
            <a href="#extra" className='font-semiboldtext-[14px] font-serif text-accent'> Extra</a>
          </div>
        </div>
      </div>
    </header>
  );
}
