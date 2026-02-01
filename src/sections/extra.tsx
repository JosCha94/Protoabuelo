import { useState, useEffect, useRef } from "react";

export default function Extra() {
  // Galería de imágenes
  const galeria = [
    { nombre: "sol", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREQEEf54d3-PECxsaa-sldfVQpxCNKg013gQ&s" },
    { nombre: "re", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPMKNt8NIgf-CW-b4y4narJcZZy2_YXu6x_A&s" },
    { nombre: "fa", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKwUSZCBgC85nsQRwGt2pMYSDFwXSJch6FrQ&s" },
    { nombre: "etc", url: "https://img.freepik.com/vector-gratis/tres-notas-musicales-flotando-arriba_78370-7371.jpg?semt=ais_hybrid&w=740&q=80" }
  ];

  // Estado para los índices de cada imagen
  const [indices, setIndices] = useState([0, 0, 0]);
  // Estado para la imagen seleccionada
  const [seleccionada, setSeleccionada] = useState(99);

  // Derivar clave directamente de indices: SIEMPRE el nombre actual mostrado en cada posición
  const clave = {
    1: galeria[indices[0]].nombre,
    2: galeria[indices[1]].nombre,
    3: galeria[indices[2]].nombre
  };

  // Referencia para el contenedor, para el focus
  const containerRef = useRef<HTMLDivElement>(null);

  // Manejar teclas
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setIndices(prev => {
          const nuevos = [...prev];
          nuevos[seleccionada] = (nuevos[seleccionada] + 1) % galeria.length;
          return nuevos;
        });
        e.preventDefault();
      } else if (e.key === "ArrowLeft") {
        setIndices(prev => {
          const nuevos = [...prev];
          nuevos[seleccionada] = (nuevos[seleccionada] - 1 + galeria.length) % galeria.length;
          return nuevos;
        });
        e.preventDefault();
      }
    };
    // Solo escuchar si el contenedor está enfocado
    const current = containerRef.current;
    if (current) {
      current.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      if (current) {
        current.removeEventListener("keydown", handleKeyDown);
      }
    };
  }, [seleccionada, galeria.length]);

  // Para que el contenedor sea focusable
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.tabIndex = 0;
    }
  }, []);

  console.log("Clave actual:", clave);

  return (
    <section id="extra" className="w-full h-140 flex items-center justify-center px-4 bg-bg-[#fdfbf7]">
      <div
        className="text-center outline-none"
        ref={containerRef}
        tabIndex={0}
        style={{ width: "100%" }}
      >

        <div className='w-fit flex justify-center items-center gap-2 mx-auto mb-10'>
          <div className='md:w-85.75 w-22 border-b border-accent'></div>
          <p className='font-normal font-playfair-display md:text-[40px] text-[28px] text-accent md:w-auto w-37.5 leading-6 text-center'>Código del autor</p>
          <div className='md:w-85.75 w-22 border-b border-accent'></div>
        </div>

        <p className="md:block hidden">
          Haz clic en una imagen para seleccionarla. Usa las flechas del teclado para cambiar la imagen en la seleccionada:
        </p>
        <p className="md:hidden block">
          Haz clic en una imagen para seleccionarla. Usa las flechas <b>← Izquierda</b> y <b>Derecha →</b> para cambiar la imagen en la seleccionada:
        </p>
        <br />
        <div className="flex gap-3 md:w-fit w-full mx-auto items-center">
          {[0, 1, 2].map((i) => (
            <img
              key={i}
              className={
                `option md:w-75 md:h-50 w-[30%] h-auto object-contain rounded-2xl mt-5 border-2 border-solid border-gray-2 mr-0!` +
                (seleccionada === i ? "selected border-accent! shadow-[0_0_15px_rgba(139,69,19,0.3)]! rounded-lg! md:p-4 p-2! " : "")
              }
              src={galeria[indices[i]].url}
              alt={galeria[indices[i]].nombre}
              onClick={() => setSeleccionada(i)}
              style={{ cursor: "pointer", marginRight: 10 }}
            />
          ))}
        </div>


        <div className="flex justify-center gap-10 mt-5 md:hidden">
          <button
            className="w-12 h-12 flex items-center justify-center rounded-full border border-accent/20 bg-accent/5 active:scale-90 transition-all"
            onClick={() => setIndices(prev => {
              const n = [...prev]; n[seleccionada] = (n[seleccionada] - 1 + galeria.length) % galeria.length; return n;
            })}
          >
            <span className="text-accent text-xl">←</span>
          </button>
          <button
            className="w-12 h-12 flex items-center justify-center rounded-full border border-accent/20 bg-accent/5 active:scale-90 transition-all"
            onClick={() => setIndices(prev => {
              const n = [...prev]; n[seleccionada] = (n[seleccionada] + 1) % galeria.length; return n;
            })}
          >
            <span className="text-accent text-xl">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}