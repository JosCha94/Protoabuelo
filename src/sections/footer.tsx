import Logo from '../assets/protoabuelo_logo.jpg'
import whatsappIcon from '../assets/icono-whatsapp.svg'
import instagramIcon from '../assets/icono-instagram.svg'
import facebookIcon from '../assets/icono-facebook.svg'

export default function Footer() {
  return (
    <footer className='w-full py-16 bg-gray relative'>
      <div className='w-14 h-14 p-1 rounded-full overflow-hidden bg-white flex items-center justify-center mx-auto border border-accent'>
        <img src={Logo} alt="Protoabuelo Logo" className='w-full h-full object-contain' />
      </div>
      <p className='font-serif text-white text-[18px] font-normal italic mt-5.5 w-fit mx-auto'>Una experiencia que se disfruta nota a nota</p>

      <div className='w-fit flex gap-x-5 mx-auto mt-5.5'>
        <a href="" style={{ backgroundImage: `url("${whatsappIcon}")` }} className='bg-contain bg-center bg-no-repeat w-8 h-8'></a>
        <a href="https://www.instagram.com/protoabuelo/" target='_blank' rel="noopener noreferrer" style={{ backgroundImage: `url("${instagramIcon}")` }} className='bg-contain bg-center bg-no-repeat w-8 h-8'></a>
        <a href="https://www.facebook.com/profile.php?id=61576851827791" target='_blank' rel="noopener noreferrer" style={{ backgroundImage: `url("${facebookIcon}")` }} className='bg-contain bg-center bg-no-repeat w-8 h-8'></a>
      </div>
      <div className='w-125 border-b-2 border-white-2 mx-auto mt-5.5'></div>
      <p className='text-[16px] font-lato font-normal w-fit mx-auto mt-5.5 text-white-2'>© 2025 Protoabuelo. Todos los derechos reservados.</p>

      <p className='text-[12px] text-white-2 font-normal absolute bottom-2 right-2'>Designed and developed by Joses</p>

    </footer>
  )
}
