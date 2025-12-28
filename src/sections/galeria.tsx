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

  return (
    <section id="areas" className="">

      <div className="splide splide-conoce">
        <div className="splide__track">
          <div className="splide__list">
            <div className="splide__slide flex items-center transition-all">
              <img src="https://www.machupicchu.biz/sites/default/files/valle-majes.png"
                alt="Valle de Majes" width="1040"
                height="585" title="Valle de Majes"
              />
            </div>
            <div className="splide__slide flex items-center transition-all">
              <img src="https://www.machupicchu.biz/sites/default/files/valle-majes.png"
                alt="Imagen 2" width="1040"
                height="585" title="Imagen 2"
              />
            </div>
            <div className="splide__slide flex items-center transition-all">
              <img src="https://www.machupicchu.biz/sites/default/files/valle-majes.png"
                alt="Imagen 3" width="1040"
                height="585" title="Imagen 3"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
