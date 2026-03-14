import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Suspense } from "react"
import { Model } from "./components/IslaMaria"
import { Environment } from "@react-three/drei"
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { InfoSection } from "./components/InfoSection"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-transparent font-sans">
      <div className="pointer-events-auto fixed inset-0 z-[-10] bg-slate-900">
        <Canvas camera={{ position: [0, 5, 20], fov: 50 }}>
          <Suspense fallback={null}>
            <Environment files="/limpopo_golf_course_2k.exr" background />
            <Model />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            makeDefault
            autoRotate
            autoRotateSpeed={1.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 4}
          />
        </Canvas>
      </div>

      <div className="pointer-events-none relative z-10 flex w-full flex-col">
        <Navbar />

        <div className="min-h-[100dvh]">
          <Hero />
        </div>

        <div className="pointer-events-auto bg-white">
          <InfoSection />
          <Footer />
        </div>
      </div>
    </main>
  )
}
