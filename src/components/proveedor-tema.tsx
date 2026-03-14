import * as React from "react"

export type Tema = "dark" | "light" | "system"
export type TemaResuelto = "dark" | "light"

export type PropiedadesProveedorTema = {
  children: React.ReactNode
  temaPorDefecto?: Tema
  claveAlmacenamiento?: string
  deshabilitarTransicionesCambio?: boolean
}

export type EstadoProveedorTema = {
  tema: Tema
  establecerTema: (tema: Tema) => void
}

const CONSULTA_ESQUEMA_COLOR = "(prefers-color-scheme: dark)"
const VALORES_TEMA: Tema[] = ["dark", "light", "system"]

const ContextoProveedorTema = React.createContext<
  EstadoProveedorTema | undefined
>(undefined)

function esTema(value: string | null): value is Tema {
  if (value === null) {
    return false
  }

  return VALORES_TEMA.includes(value as Tema)
}

function obtenerTemaSistema(): TemaResuelto {
  if (window.matchMedia(CONSULTA_ESQUEMA_COLOR).matches) {
    return "dark"
  }

  return "light"
}

function deshabilitarTransicionesTemporalmente() {
  const style = document.createElement("style")
  style.appendChild(
    document.createTextNode(
      "*,*::before,*::after{-webkit-transition:none!important;transition:none!important}"
    )
  )
  document.head.appendChild(style)

  return () => {
    window.getComputedStyle(document.body)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        style.remove()
      })
    })
  }
}

function esObjetivoEditable(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  if (target.isContentEditable) {
    return true
  }

  const editableParent = target.closest(
    "input, textarea, select, [contenteditable='true']"
  )
  if (editableParent) {
    return true
  }

  return false
}

export function ProveedorTema({
  children,
  temaPorDefecto = "system",
  claveAlmacenamiento = "vite-ui-theme",
  deshabilitarTransicionesCambio = true,
  ...props
}: PropiedadesProveedorTema) {
  const [tema, setStateTema] = React.useState<Tema>(() => {
    const temaAlmacenado = localStorage.getItem(claveAlmacenamiento)
    if (esTema(temaAlmacenado)) {
      return temaAlmacenado
    }

    return temaPorDefecto
  })

  const establecerTema = React.useCallback(
    (siguienteTema: Tema) => {
      localStorage.setItem(claveAlmacenamiento, siguienteTema)
      setStateTema(siguienteTema)
    },
    [claveAlmacenamiento]
  )

  const aplicarTema = React.useCallback(
    (siguienteTema: Tema) => {
      const raiz = document.documentElement
      const temaResuelto =
        siguienteTema === "system" ? obtenerTemaSistema() : siguienteTema
      const restaurarTransiciones = deshabilitarTransicionesCambio
        ? deshabilitarTransicionesTemporalmente()
        : null

      raiz.classList.remove("light", "dark")
      raiz.classList.add(temaResuelto)

      if (restaurarTransiciones) {
        restaurarTransiciones()
      }
    },
    [deshabilitarTransicionesCambio]
  )

  React.useEffect(() => {
    aplicarTema(tema)

    if (tema !== "system") {
      return undefined
    }

    const consultaMedia = window.matchMedia(CONSULTA_ESQUEMA_COLOR)
    const manejarCambio = () => {
      aplicarTema("system")
    }

    consultaMedia.addEventListener("change", manejarCambio)

    return () => {
      consultaMedia.removeEventListener("change", manejarCambio)
    }
  }, [tema, aplicarTema])

  React.useEffect(() => {
    const manejarTeclaPresionada = (evento: KeyboardEvent) => {
      if (evento.repeat) {
        return
      }

      if (evento.metaKey || evento.ctrlKey || evento.altKey) {
        return
      }

      if (esObjetivoEditable(evento.target)) {
        return
      }

      if (evento.key.toLowerCase() !== "d") {
        return
      }

      setStateTema((temaActual) => {
        const siguienteTema =
          temaActual === "dark"
            ? "light"
            : temaActual === "light"
              ? "dark"
              : obtenerTemaSistema() === "dark"
                ? "light"
                : "dark"

        localStorage.setItem(claveAlmacenamiento, siguienteTema)
        return siguienteTema
      })
    }

    window.addEventListener("keydown", manejarTeclaPresionada)

    return () => {
      window.removeEventListener("keydown", manejarTeclaPresionada)
    }
  }, [claveAlmacenamiento])

  React.useEffect(() => {
    const manejarCambioAlmacenamiento = (evento: StorageEvent) => {
      if (evento.storageArea !== localStorage) {
        return
      }

      if (evento.key !== claveAlmacenamiento) {
        return
      }

      if (esTema(evento.newValue)) {
        setStateTema(evento.newValue)
        return
      }

      setStateTema(temaPorDefecto)
    }

    window.addEventListener("storage", manejarCambioAlmacenamiento)

    return () => {
      window.removeEventListener("storage", manejarCambioAlmacenamiento)
    }
  }, [temaPorDefecto, claveAlmacenamiento])

  const valor = React.useMemo(
    () => ({
      tema,
      establecerTema,
    }),
    [tema, establecerTema]
  )

  return (
    <ContextoProveedorTema.Provider {...props} value={valor}>
      {children}
    </ContextoProveedorTema.Provider>
  )
}

export const usarTema = () => {
  const contexto = React.useContext(ContextoProveedorTema)

  if (contexto === undefined) {
    throw new Error("usarTema debe usarse dentro de un ProveedorTema")
  }

  return contexto
}
