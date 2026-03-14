import { Button } from "./ui/button"

export function Hero() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 md:px-12">
      <div className="pointer-events-auto flex w-full max-w-4xl flex-col items-center text-center mt-32">
        <h1 className="text-6xl leading-tight font-extrabold text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] md:text-8xl">
          IES ALBARREGAS
        </h1>
        <p className="mt-6 max-w-2xl p-3 text-2xl font-bold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
          Excelencia académica, innovación y compromiso en el corazón de Mérida.
        </p>

        <div className="mt-12 flex justify-center">
          <Button
            size="lg"
            className="rounded-full bg-green-600 px-10 py-7 text-xl font-bold text-white shadow-[0_0_20px_rgba(22,163,74,0.4)] transition-all hover:scale-105 hover:bg-green-700"
          >
            Descubre nuestra oferta
          </Button>
        </div>
      </div>
    </div>
  )
}
