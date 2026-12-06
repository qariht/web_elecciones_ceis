"use client"

import { useEffect, useState } from "react"

export function useHoraActual() {
  const [ahora, setAhora] = useState<number | null>(null)
  useEffect(() => {
    const actualizar = () => setAhora(Date.now())
    actualizar()
    const intervalo = window.setInterval(actualizar, 1000)
    return () => window.clearInterval(intervalo)
  }, [])
  return ahora
}
