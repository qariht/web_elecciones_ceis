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
    <div className="space-y-5">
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
                  Las bases admiten <strong className="text-foreground">enfermedad, accidente o descanso médico</strong>, calamidad de un familiar directo, representación oficial que coincida con la votación o fuerza mayor que te impida sufragar.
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

      {ahora < justificaciones.finVotoAnticipado && (
        <section className="rounded-xl border border-brand-border bg-card p-5 sm:p-7" aria-labelledby="voto-anticipado">
          <h2 id="voto-anticipado" className="font-heading text-xl font-bold">Voto anticipado por proyección social</h2>
          <div className="mt-3 space-y-2 text-sm leading-relaxed text-brand-muted-fg">
            <p>Si vas a participar en la proyección social, puedes votar excepcionalmente el <strong className="text-foreground">jueves 10 de diciembre</strong>.</p>
            <ul className="list-disc space-y-1 pl-5">
              <li><strong className="text-foreground">8:30 a. m. a 11:00 a. m.</strong> · Supervisa el presidente del Comité Electoral.</li>
              <li><strong className="text-foreground">3:00 p. m. a 6:00 p. m.</strong> · Supervisa la presidenta de la Junta de Fiscales.</li>
            </ul>
          </div>
        </section>
      )}
    </div>
  )
}
