import React, { useState, useEffect, useRef } from "react";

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
  const [seleccionada, setSeleccionada] = useState(0);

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
    <section id="extra" className="w-full h-140 flex items-center justify-center px-4">
      <div
        className="text-center mt-12.5 outline-none"
        ref={containerRef}
        tabIndex={0}
        style={{ width: "100%" }}
      >
        <p>
          Haz clic en una imagen para seleccionarla. Usa las flechas <b>← Izquierda</b> y <b>Derecha →</b> para cambiar la imagen en la seleccionada:
        </p>
        <br />
        <div className="flex gap-3 md:w-fit w-full mx-auto items-center">
          {[0, 1, 2].map((i) => (
            <img
              key={i}
              className={
                `option md:w-75 md:h-50 w-[30%] h-auto object-contain rounded-2xl mt-5 border-2 border-solid border-gray-2 mr-0!` +
                (seleccionada === i ? "selected border-blue-500! shadow-[0_0_15px_rgba(59,130,246,0.8)]! rounded-lg! md:p-4 p-2!" : "")
              }
              src={galeria[indices[i]].url}
              alt={galeria[indices[i]].nombre}
              onClick={() => setSeleccionada(i)}
              style={{ cursor: "pointer", marginRight: 10 }}
            />
          ))}
        </div>
        <div className="w-full">
          {/* Flecha izquierda solo en mobile */}
          <button
            className="md:hidden p-2 text-2xl"
            aria-label="Anterior"
            onClick={() =>
              setIndices(prev => {
                const nuevos = [...prev];
                nuevos[seleccionada] = (nuevos[seleccionada] - 1 + galeria.length) % galeria.length;
                return nuevos;
              })
            }
          >
            &#8592;
          </button>
          {/* Flecha derecha solo en mobile */}
          <button
            className="md:hidden p-2 text-2xl"
            aria-label="Siguiente"
            onClick={() =>
              setIndices(prev => {
                const nuevos = [...prev];
                nuevos[seleccionada] = (nuevos[seleccionada] + 1) % galeria.length;
                return nuevos;
              })
            }
          >
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
}