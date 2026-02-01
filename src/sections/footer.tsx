import Logo from '../assets/protoabuelo_logo.jpg'
import whatsappIcon from '../assets/icono-whatsapp.svg'
import instagramIcon from '../assets/icono-instagram.svg'
import facebookIcon from '../assets/icono-facebook.svg'

export default function Footer() {
  return (
    <footer className='md:w-full py-16 bg-gray relative flex flex-col justify-center items-center gap-y-4.5'>
      <div className='w-14 h-14 p-1 rounded-full overflow-hidden bg-white flex items-center justify-center mx-auto border border-accent/30'>
        <img src={Logo} alt="Protoabuelo Logo" className='w-full h-full object-contain' />
      </div>
      <p className='font-serif text-white md:text-[17px] text-[15px] font-medium italic  w-fit mx-auto'>Una experiencia que se disfruta nota a nota</p>

      <div className='w-fit flex gap-x-5 mx-auto '>
        <a href="" style={{ backgroundImage: `url("${whatsappIcon}")` }} className='bg-contain bg-center bg-no-repeat w-8 h-8 hover:opacity-100 hover:scale-110 transition-all duration-300'></a>
        <a href="https://www.instagram.com/protoabuelo/" target='_blank' rel="noopener noreferrer" style={{ backgroundImage: `url("${instagramIcon}")` }} className='bg-contain bg-center bg-no-repeat w-8 h-8 hover:opacity-100 hover:scale-110 transition-all duration-300'></a>
        <a href="https://www.facebook.com/profile.php?id=61576851827791" target='_blank' rel="noopener noreferrer" style={{ backgroundImage: `url("${facebookIcon}")` }} className='bg-contain bg-center bg-no-repeat w-8 h-8 hover:opacity-100 hover:scale-110 transition-all duration-300'></a>
      </div>
      <div className='md:w-100 w-[90%] border-b border-white-2/20 mx-auto'></div>
      <p className='md:text-[13px] text-[11px] font-lato font-light w-fit mx-auto  text-white-2'>Copyright © 2026 Protoabuelo. Todos los derechos reservados.</p>

      <p className='text-[10px] text-white-2 font-normal absolute bottom-2 right-2'>Designed and developed by Joses</p>

    </footer>
  )
}
