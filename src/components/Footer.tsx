import { MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="pointer-events-auto relative z-20 w-full border-t border-blue-800 bg-blue-900 px-4 py-10 text-blue-200 md:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:pr-8">
          <h3 className="mb-3 text-lg font-bold text-white">IES Albarregas</h3>
          <p className="text-sm leading-relaxed text-blue-100">
            Formando el futuro de Mérida con educación de calidad, innovación y un fuerte compromiso con nuestros alumnos.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-bold text-white">Contacto</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-3 text-sm">
              <MapPin className="h-5 w-5 shrink-0 text-blue-400 mt-0.5" /> 
              <span className="text-blue-100">Av. del Acueducto, Mérida<br/>España</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Phone className="h-5 w-5 shrink-0 text-blue-400" /> 
              <span className="text-blue-100">+34 924 00 00 00</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Mail className="h-5 w-5 shrink-0 text-blue-400" /> 
              <span className="text-blue-100">info@iesalbarregas.ejemplo</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-bold text-white">Enlaces Rápidos</h3>
          <ul className="space-y-2 text-sm flex flex-col">
            <li>
              <a href="#" className="transition-colors text-blue-100 hover:text-white">Portal Rayuela</a>
            </li>
            <li>
              <a href="#" className="transition-colors text-blue-100 hover:text-white">Admisión y Matriculación</a>
            </li>
            <li>
              <a href="#" className="transition-colors text-blue-100 hover:text-white">Proyectos Erasmus+</a>
            </li>
            <li>
              <a href="#" className="transition-colors text-blue-100 hover:text-white">AMPA</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-7xl flex-col items-center justify-center border-t border-blue-800 pt-6 pb-2 text-sm">
        <p className="text-center text-blue-300"> 
          &copy; {new Date().getFullYear()} IES Albarregas. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
