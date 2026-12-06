import { FileText } from "lucide-react"
import { InformacionJustificacion } from "./informacion-justificacion"
import { PageHeader } from "@/components/web/page-header"

export const metadata = { title: "Formato de justificación" }

export default function JustificacionPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <PageHeader category="Elecciones CEIS 2027" icon={FileText} title="Formato de justificación"
        description="Justificación de inasistencia al acto de sufragio." />
      <InformacionJustificacion />
    </div>
  )
}
