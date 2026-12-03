"use client"

import { useEffect, useState } from "react"
import { BellRing, X } from "lucide-react"
import styles from "./presentacion.module.css"

const finCuentaRegresiva = Date.parse("2026-12-11T09:00:00-05:00")
const finAviso = Date.parse("2026-12-05T00:00:00-05:00")

function useHoraActual() {
  const [ahora, setAhora] = useState<number | null>(null)
  useEffect(() => {
    const actualizar = () => setAhora(Date.now())
    actualizar()
    const intervalo = window.setInterval(actualizar, 1000)
    return () => window.clearInterval(intervalo)
  }, [])
  return ahora
}

// Cada fila representa cinco píxeles de la cifra.
const cifras = [
  [14,17,19,21,25,17,14], [4,12,4,4,4,4,14],
  [14,17,1,2,4,8,31], [30,1,1,14,1,1,30],
  [2,6,10,18,31,2,2], [31,16,16,30,1,1,30],
  [14,16,16,30,17,17,14], [31,1,2,4,8,8,8],
  [14,17,17,14,17,17,14], [14,17,17,15,1,1,14],
]
const trazos = cifras.map(filas => filas.flatMap((bits, y) =>
  Array.from({ length: 5 }, (_, x) => bits & (16 >> x) ? `M${x} ${y}h1v1h-1z` : "")
).join(" "))

export function CuentaRegresiva() {
  const ahora = useHoraActual()
  if (ahora === null || ahora >= finCuentaRegresiva) return null
  const segundos = Math.ceil((finCuentaRegresiva - ahora) / 1000)
  const unidades = [
    { etiqueta: "Días", valor: Math.floor(segundos / 86400) },
    { etiqueta: "Horas", valor: Math.floor(segundos / 3600) % 24 },
    { etiqueta: "Minutos", valor: Math.floor(segundos / 60) % 60 },
    { etiqueta: "Segundos", valor: segundos % 60 },
  ]
  const restante = unidades.map(({ valor, etiqueta }) => `${valor} ${etiqueta.toLowerCase()}`).join(", ")

  return (
    <div className={styles.reloj} role="timer" aria-label={`Acto de Sufragio, 11 de diciembre a las 9:00 a. m., hora de Perú. Faltan ${restante}.`}>
      <div className={styles.encabezadoReloj}>
        <strong>Acto de Sufragio</strong>
        <span>11 dic. · 9 a. m.</span>
      </div>
      <div className={styles.unidades}>
        {unidades.map(({ etiqueta, valor }) => {
          const digitos = String(valor).padStart(2, "0")
          return (
            <div key={etiqueta} className={styles.unidad}>
              <svg aria-hidden="true" viewBox={`-0.4 -0.4 ${digitos.length * 6 - 0.2} 7.8`}>
                {Array.from(digitos, (digito, posicion) => (
                  <path key={posicion} transform={`translate(${posicion * 6} 0)`} d={trazos[Number(digito)]} />
                ))}
              </svg>
              <span>{etiqueta}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function AvisoPresentacion() {
  const ahora = useHoraActual()
  const [cerrado, cerrar] = useState(() => {
    try { return typeof window !== "undefined" && sessionStorage.getItem("ceis-aviso-20261204-2030") === "1" }
    catch { return false }
  })
  const [cerrando, iniciarCierre] = useState(false)
  if (ahora === null || ahora >= finAviso || cerrado) return null
  return <aside
    className={cerrando ? `${styles.aviso} ${styles.avisoSaliendo}` : styles.aviso}
    aria-label="Aviso electoral"
    onAnimationEnd={evento => {
      if (cerrando && evento.target === evento.currentTarget) cerrar(true)
    }}
  >
    <BellRing size={21} aria-hidden="true" />
    <div role="status"><strong>Segunda presentación de propuestas</strong>
      <p>Viernes 4 de diciembre · 8:30 p. m.</p></div>
    <button type="button" aria-label="Cerrar aviso" disabled={cerrando} onClick={() => {
      iniciarCierre(true)
      try { sessionStorage.setItem("ceis-aviso-20261204-2030", "1") } catch {}
    }}><X size={18}/></button>
  </aside>
}
