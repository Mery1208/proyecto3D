import { Button } from "./ui/button"
import { Menu } from "lucide-react"

export function Navbar() {
  return (
    <nav className="pointer-events-auto absolute top-0 right-0 left-0 z-50 flex items-center justify-between bg-blue-900 shadow-md p-4 md:px-12 border-b border-blue-800">
      <div className="flex items-center gap-3">
        <a href="/" className="flex items-center gap-3 bg-white/10 p-1 rounded-xl backdrop-blur-sm">
          <img
            src="/logo.png"
            alt="IES Albarregas Logo"
            className="h-12 w-auto brightness-0 invert"
          />
        </a>
      </div>

      <div className="hidden items-center gap-8 md:flex">
        <a
          href="#oferta"
          className="font-medium text-blue-100 transition-colors hover:text-white"
        >
          Oferta Educativa
        </a>
        <a
          href="#instalaciones"
          className="font-medium text-blue-100 transition-colors hover:text-white"
        >
          Instalaciones
        </a>
        <a
          href="#contacto"
          className="font-medium text-blue-100 transition-colors hover:text-white"
        >
          Contacto
        </a>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="default"
          className="hidden rounded-full bg-green-600 px-6 font-semibold text-white shadow-lg shadow-green-500/30 hover:bg-green-700 md:inline-flex"
        >
          Matricúlate
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="md:hidden border-blue-700 bg-blue-800 text-white hover:bg-blue-700 hover:text-white"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>
    </nav>
  )
}
