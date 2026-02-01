import fondo from '../assets/fondo.png';
export default function Banner() {
  return (
    <section id="banner" className="w-full h-screen relative">

      <h1 className="hidden">Protoabuelo</h1>
      <p className='font-lato text-[2.1rem] text-white text-center absolute top-0 left-0 w-full mt-5'>Protoabuelo</p>


      <p className='font-playfair-display md:text-[3.875rem] text-[3rem] text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Próximamente</p>



      {/* <video id="bannerVideo" muted autoplay loop playsinline className="w-full h-full object-cover absolute top-0 left-0">
        <source src="<?= $banner['video']; ?>" type="video/mp4"> */}
      {/* <!-- Fallback a imagen si el video no carga --> */}
      {/* Tu navegador no soporta videos HTML5. */}
      {/* </video> */}
      {/* <button id="audioBtn"
        className="floating-button border-1 border-solid border-sandin-gray bg-sandin-black hover:bg-sandin-gray w-35 h-35 rounded-full flex items-center justify-center fixed right-20 bottom-110 z-100">
        <span id="audioIcon" className="W-20 H-20">🔊</span>
      </button> */}

      <div style={{ backgroundImage: `url(${fondo})` }}
        className="w-full h-full bg-center bg-cover bg-no-repeat">
      </div>

    </section>
  )
}
