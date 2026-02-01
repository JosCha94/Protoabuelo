import { useEffect } from 'react'
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css';

export default function Galeria() {
  useEffect(() => {
    const splides_conoce = document.querySelectorAll(".splide-conoce");
    if (splides_conoce) {
      splides_conoce.forEach((splide_conoce) => {
        const slider = new Splide(splide_conoce as HTMLElement, {
          perPage: 3,
          perMove: 1,
          arrows: false,
          pagination: false,
          type: "loop",
          drag: true,
          autoplay: false,
          gap: 0,

          focus: "center",
          breakpoints: {
            768: {
              pagination: true,
              perPage: 1,
            },
          },
        });
        slider.mount();
      });
    }
  }, []);

  return (<>
    <section id="galeria" className="pt-16 w-full overflow-x-hidden md:pb-0 pb-15 bg-[#fdfbf7]">
      <div className='w-fit flex justify-center items-center gap-2 mx-auto'>
        <div className='md:w-85.75 w-25 border-b border-accent'></div>
        <p className='font-normal font-playfair-display md:text-[40px] text-[28px] text-accent md:w-auto w-37.5 leading-6 text-center'>Nuestro proceso</p>
        <div className='md:w-85.75 w-25 border-b border-accent'></div>
      </div>
      <div className='pt-13 pb-15 w-fit justify-between mx-auto gap-3 flex md:flex-row flex-col'>
        <button className='w-50 h-16 font-normal text-[18px]  font-lato border border-accent hover:font-bold hover:bg-accent text-accent hover:text-white-2 text-center px-9 py-1 transition-all hover:tracking-wide leading-tight rounded-full hover:shadow-accent/20 cursor-pointer'>Cosecha y
          Preparación</button>
        <button className='w-50 h-16 font-normal text-[18px]  font-lato border border-accent hover:font-bold hover:bg-accent text-accent hover:text-white-2 text-center px-9 py-1 transition-all hover:tracking-wide leading-tight rounded-full hover:shadow-accent/20 cursor-pointer'>Fermentación y
          Elaboración</button>
        <button className='w-50 h-16 font-normal text-[18px]  font-lato border border-accent hover:font-bold hover:bg-accent text-accent hover:text-white-2 text-center px-9 py-1 transition-all hover:tracking-wide leading-tight rounded-full hover:shadow-accent/20 cursor-pointer'>Crianza y
          Embotellado</button>
      </div>
      <div className="splide splide-conoce">
        <div className="splide__track">
          <div className="splide__list">
            <div className="splide__slide flex items-center transition-all">
              <div className="div-1 md:cursor-grab active:md:cursor-grabbing">
                <img src="https://www.machupicchu.biz/sites/default/files/valle-majes.png"
                  alt="Valle de Majes" width="1040"
                  height="585" title="Valle de Majes" className="rounded-xl shadow-2xl border border-stone-200"
                />
              </div>
            </div>
            <div className="splide__slide flex items-center transition-all">
              <div className="div-1 md:cursor-grab active:md:cursor-grabbing">
                <img src="https://www.machupicchu.biz/sites/default/files/valle-majes.png"
                  alt="Valle de Majes" width="1040"
                  height="585" title="Valle de Majes" className="rounded-xl shadow-2xl border border-stone-200"
                />
              </div>
            </div>
            <div className="splide__slide flex items-center transition-all">
              <div className="div-1 md:cursor-grab active:md:cursor-grabbing">
                <img src="https://www.machupicchu.biz/sites/default/files/valle-majes.png"
                  alt="Valle de Majes" width="1040"
                  height="585" title="Valle de Majes" className="rounded-xl shadow-2xl border border-stone-200"
                />
              </div>
            </div>
            <div className="splide__slide flex items-center transition-all">
              <div className="div-1 md:cursor-grab active:md:cursor-grabbing">
                <img src="https://www.machupicchu.biz/sites/default/files/valle-majes.png"
                  alt="Valle de Majes" width="1040"
                  height="585" title="Valle de Majes" className="rounded-xl shadow-2xl border border-stone-200"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
  )
}
