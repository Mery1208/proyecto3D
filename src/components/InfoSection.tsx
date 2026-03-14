import { Button } from "./ui/button"

export function InfoSection() {
  return (
    <section className="pointer-events-auto relative z-20 w-full bg-green-800 px-4 py-16 text-white border-t border-green-700">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold text-center md:text-left">
          Bienvenido al IES Albarregas
        </h2>
        
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="flex-1 space-y-4 text-lg text-green-50">
            <p>
              ¡Hola! Esta es la página de nuestro instituto. Estamos en Mérida, justo al lado del Acueducto de los Milagros.
            </p>
            <p>
              En nuestro centro puedes estudiar los siguientes cursos:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Educación Secundaria Obligatoria (ESO)</li>
              <li>Bachillerato (Ciencias, y Humanidades y Ciencias Sociales)</li>
              <li>Ciclos Formativos de Grado Medio y Superior (sobre todo de la familia de Informática)</li>
              <li>Formación Profesional Básica</li>
            </ul>
            <p>
              Además, solemos participar en proyectos europeos como Erasmus+ para poder viajar y aprender cómo se trabaja en otros países.
            </p>
            
            <div className="pt-4">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-6 rounded shadow-md text-lg">
                Saber más sobre el centro
              </Button>
            </div>
          </div>

          <div className="w-full md:w-1/2 lg:w-2/5 flex md:justify-end">
            <img 
              src="/instituto-albarregas.jpg" 
              alt="IES Albarregas" 
              className="w-full max-w-md rounded shadow-black/30 shadow-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
