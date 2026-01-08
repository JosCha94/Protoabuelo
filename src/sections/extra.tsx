import proximamente from '../assets/proximamente.avif'

export default function Extra() {
  return (
    <section id='extra' className='w-full h-140 bg-black flex items-center justify-center'>
      <img src={proximamente} alt="Próximamente" className='w-64 h-auto object-contain' />
    </section>
  )
}