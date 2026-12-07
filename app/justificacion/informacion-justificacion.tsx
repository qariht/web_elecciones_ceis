"use client"

import { Download } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { justificaciones, plazoJustificacion } from "@/data/sufragio"
import { useHoraActual } from "@/lib/use-hora-actual"

export function InformacionJustificacion() {
  const ahora = useHoraActual()
  if (ahora === null) return null
  const plazo = plazoJustificacion(ahora)

  return (
    <>
      {plazo === "cerrado" ? (
        <p role="status" className="rounded-xl border border-brand-border bg-card p-5 text-sm text-brand-muted-fg sm:p-7">
          La recepción de justificaciones está cerrada.
        </p>
      ) : (
        <section className="rounded-xl border border-brand-border bg-card p-5 sm:p-7" aria-labelledby="descarga">
          <h2 id="descarga" className="font-heading text-2xl font-bold">
            {plazo === "emergencias" ? "Solo justificaciones por emergencia" : "Formato para estudiantes"}
          </h2>
          <div className="mb-5 mt-3 space-y-3 text-sm leading-relaxed text-brand-muted-fg">
            {plazo === "ordinario" ? (
              <>
                <p>
                  Las bases admiten enfermedad, <strong className="text-foreground">accidente o descanso médico</strong>, <strong className="text-foreground">calamidad de un familiar directo</strong>, <strong className="text-foreground">representación oficial</strong> que coincida con la votación o <strong className="text-foreground">fuerza mayor</strong> que te impida sufragar.
                </p>
                <p>
                  Envía tu solicitud hasta el <strong className="text-foreground">{justificaciones.plazoOrdinario}</strong> (hora de Perú). Los correos que lleguen después de las <strong className="text-foreground">23:59</strong> quedan fuera de plazo.
                </p>
              </>
            ) : (
              <p>
                Si hoy tienes una <strong className="text-foreground">emergencia médica, un accidente u otro hecho imprevisible</strong> que te impide votar, tú o tu representante deben avisar al Comité Electoral y enviar la solicitud el <strong className="text-foreground">{justificaciones.plazoEmergencias}</strong> (hora de Perú).
              </p>
            )}
            <p>
              Envía el <strong className="text-foreground">formato completo y las evidencias</strong> a{" "}
              <a className="break-words font-semibold text-foreground underline underline-offset-4" href={`mailto:${justificaciones.correo}`}>
                {justificaciones.correo}
              </a>.
            </p>
            <p><em>Bases electorales, artículos {plazo === "ordinario" ? "37, 38 y 40" : "39 y 40"}.</em></p>
          </div>
          <a className={buttonVariants()} href="/documentos/formato-justificacion-ceis-2027.pdf" download>
            <Download aria-hidden="true" /> Descargar formato (PDF)
          </a>
        </section>
      )}
    </>
  )
}
