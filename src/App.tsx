import { useState, useEffect } from "react";

const mensajes = [
  "¿Segura? 🥺",
  "Oye… yo ya me ilusioné 😳",
  "Mi corazón no soporta otro NO 💔",
  "Prometo tacos, risas y abrazos 🥰",
  "No quiero a nadie más… solo a ti ❤️",
  "Mi corazón ya te eligió 💓",
  "Este momento lo voy a recordar siempre 🥹",
  "Sería muy feliz contigo, de verdad 💖",
  "No juegues con mis sentimientos 😢",
];

type MensajeFlotante = {
  id: number;
  texto: string;
  left: number;
  top: number;
  size: number;
};

function App() {
  const [indexMensaje, setIndexMensaje] = useState(0);
  const [scaleSi, setScaleSi] = useState(1);
  const [scaleNo, setScaleNo] = useState(1);
  const [posNo, setPosNo] = useState({ x: 0, y: 0 });
  const [acepto, setAcepto] = useState(false);
  const [noPresionado, setNoPresionado] = useState(false);
  const [flotantes, setFlotantes] = useState<MensajeFlotante[]>([]);
  const [botonNoVisible, setBotonNoVisible] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getMaxMovement = () => {
    if (windowSize.width < 640) return 80;
    if (windowSize.width < 1024) return 120;
    return 200;
  };

  const moverNo = () => {
    if (!botonNoVisible) return;

    setNoPresionado(true);

    setIndexMensaje((prev) => (prev < mensajes.length - 1 ? prev + 1 : 0));

    const growthFactor = windowSize.width < 640 ? 0.2 : 0.25;
    const shrinkFactor = windowSize.width < 640 ? 0.12 : 0.15;

    setScaleSi((prev) => Math.min(prev + growthFactor, 4));
    setScaleNo((prev) => {
      const newScale = Math.max(prev - shrinkFactor, 0.2);
      if (newScale <= 0.3) {
        setTimeout(() => {
          setBotonNoVisible(false);
        }, 300);
      }
      return newScale;
    });

    const maxMovement = getMaxMovement();
    setPosNo({
      x: Math.random() * maxMovement * 2 - maxMovement,
      y: Math.random() * maxMovement * 2 - maxMovement,
    });

    agregarMensajeFlotante(mensajes[indexMensaje]);
  };

  const agregarMensajeFlotante = (texto: string) => {
    const isMobile = windowSize.width < 640;

    const nuevoMensaje: MensajeFlotante = {
      texto,
      id: Date.now(),
      left: isMobile ? Math.random() * 60 + 20 : Math.random() * 70 + 15,
      top: isMobile ? Math.random() * 50 + 25 : Math.random() * 60 + 20,
      size: isMobile ? Math.random() * 0.3 + 0.8 : Math.random() * 0.8 + 0.8,
    };

    setFlotantes((prev) => [...prev, nuevoMensaje].slice(-4));

    setTimeout(() => {
      setFlotantes((prev) => prev.filter((msg) => msg.id !== nuevoMensaje.id));
    }, 2200);
  };

  const handleAceptar = () => {
    setFlotantes([]);

    setAcepto(true);
  };

  if (acepto) {
    return (
      <div className="relative flex flex-col justify-center items-center min-h-screen gap-4 md:gap-8 bg-linear-to-br from-pink-100 via-rose-50 to-purple-50 overflow-hidden text-center p-4 md:p-8">
        {[...Array(windowSize.width < 640 ? 25 : 40)].map((_, i) => (
          <span
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize:
                windowSize.width < 640
                  ? "1rem"
                  : windowSize.width < 1024
                    ? "1.5rem"
                    : "2rem",
              animationDelay: `${Math.random() * 2}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          >
            {["💖", "🎉", "🥳", "🎊", "💘"][Math.floor(Math.random() * 5)]}
          </span>
        ))}

        <div className="w-full max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-xl px-4">
          <video
            src="/media/ValentinGIF.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-xl md:rounded-2xl shadow-lg md:shadow-2xl"
          />
        </div>

        <div className="space-y-3 md:space-y-6 px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-pink-600 animate-pulse">
            ¡SABÍA QUE DIRÍAS QUE SÍ! 💘🎆
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-700">
            Gracias por hacerme la persona más feliz ❤️
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen gap-4 md:gap-8 bg-linear-to-br from-pink-50 via-rose-50 to-red-50 text-center overflow-hidden p-4">
      {[...Array(windowSize.width < 640 ? 15 : 25)].map((_, i) => (
        <span
          key={i}
          className="absolute animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: windowSize.width < 640 ? "1rem" : "1.5rem",
            animationDelay: `${Math.random() * 5}s`,
            opacity: Math.random() * 0.4 + 0.2,
          }}
        >
          💕
        </span>
      ))}

      {noPresionado &&
        flotantes.map((msg) => (
          <div
            key={msg.id}
            className="absolute px-3 py-2 sm:px-4 sm:py-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-pink-200 animate-fade-in-out"
            style={{
              left: `${msg.left}%`,
              top: `${msg.top}%`,
              transform: `translate(-50%, -50%) scale(${msg.size})`,
              fontSize: windowSize.width < 640 ? "0.75rem" : "1rem",
              maxWidth: windowSize.width < 640 ? "80vw" : "auto",
            }}
          >
            <span className="text-pink-600 font-semibold whitespace-nowrap">
              {msg.texto}
            </span>
          </div>
        ))}

      <div className="w-52 h-1/2 sm:w-56 sm:h-1/2 md:w-64 md:h-1/2 lg:w-72 lg:h-1/2">
        <img
          src="/media/Valentin.jpeg"
          alt="San Valentín"
          className="w-full h-full object-cover rounded-xl md:rounded-2xl shadow-lg md:shadow-xl border-4 border-white"
        />
      </div>

      <div className="space-y-4 md:space-y-6 px-4 max-w-2xl">
        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-pink-500">
          ¿Quieres ser mi San Valentín? 💘
        </h2>
      </div>

      <div
        className={`flex ${windowSize.width < 640 ? "justify-between" : "justify-between"} gap-4 md:gap-8 items-center justify-center mt-4 md:mt-8 px-4 w-full max-w-md`}
      >
        <button
          onClick={handleAceptar}
          style={{
            transform: `scale(${scaleSi})`,
            minWidth: windowSize.width < 640 ? "auto" : `${scaleSi * 80}px`,
            padding: windowSize.width < 640 ? "1rem" : "1.5rem",
          }}
          className="relative bg-linear-to-r from-emerald-400 to-green-500 text-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <span className="text-lg sm:text-xl md:text-2xl font-bold block px-4">
            SÍ 💖
          </span>
        </button>

        {botonNoVisible && (
          <button
            onMouseEnter={windowSize.width >= 768 ? moverNo : undefined}
            onClick={moverNo}
            onTouchStart={moverNo}
            style={{
              transform: `translate(${posNo.x}px, ${posNo.y}px) scale(${scaleNo})`,
              opacity: scaleNo,
              padding: windowSize.width < 640 ? "1rem" : "1.5rem",
            }}
            className="relative bg-linear-to-r from-rose-400 to-red-500 text-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl transition-all duration-300 hover:shadow-2xl active:scale-95"
          >
            <span className="text-lg sm:text-xl md:text-2xl font-bold block px-4">
              NO {scaleNo < 0.7 ? "😭" : "💔"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
