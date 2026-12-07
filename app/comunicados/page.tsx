"use client"

import Link from "next/link"
import { motion, MotionConfig } from "framer-motion"
import {
  CalendarDays,
  FileText,
  Megaphone,
  ShieldCheck,
  Tag,
  ScrollText,
  BellRing,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PageHeader } from "@/components/web/page-header"
import { PDF_BASES_ELECTORALES, PDF_CRONOGRAMA_ELECTORAL, VERSION_DOCUMENTOS_ELECTORALES } from "@/data/kit-electoral"

interface Publicacion {
  id: string
  tipo: "Resolución" | "Comunicado" | "Aviso"
  numero: string
  fecha: string
  titulo: string
  resumen: string
  version?: string
  archivoUrl?: string
  imagenUrl?: string
  enlaces?: { href: string; texto: string }[]
}

const PUBLICACIONES: Publicacion[] = [
  {
    id: "bases-cronograma-3-dic",
    tipo: "Comunicado",
    numero: "DOCUMENTOS ELECTORALES",
    fecha: "7 de diciembre de 2026",
    titulo: "Actualización del cronograma y las bases electorales",
    version: VERSION_DOCUMENTOS_ELECTORALES,
    resumen:
      "El Comité Electoral pone a disposición el cronograma y las bases actualizados de las Elecciones CEIS 2027.",
    enlaces: [
      { href: PDF_CRONOGRAMA_ELECTORAL, texto: "Ver cronograma (PDF)" },
      { href: PDF_BASES_ELECTORALES, texto: "Ver bases electorales (PDF)" },
    ],
  },
  {
    id: "segunda-presentacion-propuestas",
    tipo: "Comunicado",
    numero: "PRESENTACIÓN DE PROPUESTAS",
    fecha: "3 de diciembre de 2026",
    titulo: "Segunda presentación de propuestas",
    resumen:
      "El Comité Electoral informa que la segunda presentación de propuestas de las Elecciones CEIS 2027 se realizará el viernes 4 de diciembre de 2026 a las 8:30 p. m. (20:30 h, hora de Perú).",
  },
  {
    id: "padron-y-miembros-de-mesa",
    tipo: "Comunicado",
    numero: "PADRÓN Y MIEMBROS DE MESA",
    fecha: "3 de diciembre de 2026",
    titulo: "Padrón electoral y miembros de mesa",
    resumen:
      "Ya puedes consultar tu mesa de votación, descargar el padrón electoral y revisar quiénes fueron designados como titulares y suplentes de cada mesa.",
    enlaces: [
      { href: "/padron", texto: "Consultar mi mesa" },
      { href: "/padron#miembros", texto: "Ver miembros de mesa" },
      { href: "/documentos/padron-electoral-publico-ceis-2027.pdf", texto: "Ver padrón electoral (PDF)" },
    ],
  },
  {
    id: "publicacion-lista-apta-30-oct",
    tipo: "Comunicado",
    numero: "LISTA APTA · 30 OCT.",
    fecha: "30 de octubre de 2026",
    titulo: "Publicación de la lista apta",
    resumen:
      "El Comité Electoral publica el documento oficial de la lista apta de candidatos para las Elecciones CEIS 2027. Consulta el archivo adjunto para conocer la publicación completa.",
    archivoUrl: "/documentos/publicacion-lista-apta-elecciones-ceis-2027.pdf",
  },
  {
    id: "modificacion-cronograma-28-oct",
    tipo: "Comunicado",
    numero: "CRONOGRAMA ACTUALIZADO · 28 OCT.",
    fecha: "28 de octubre de 2026",
    titulo: "Modificación del cronograma electoral",
    resumen:
      "El Comité Electoral modifica los plazos de evaluación de listas: las impugnaciones y tachas se presentan el 27 y 28 de octubre; la subsanación y absolución de observaciones, tachas e impugnaciones será el 29 de octubre; y las listas aptas se publicarán el viernes 30 de octubre. La campaña electoral podrá comenzar el sábado 31 de octubre. La fecha del acto de sufragio será reevaluada y se comunicará por los canales oficiales.",
    archivoUrl: "/documentos/comunicado-modificacion-cronograma-electoral-28-oct-2026.pdf",
  },
  {
    id: "1",
    tipo: "Comunicado",
    numero: "COMUNICADO OFICIAL N° 001-2026-CE-EPIS",
    fecha: "22 de septiembre de 2026",
    titulo: "Inscripciones de listas abiertas",
    resumen:
      "Las inscripciones ordinarias estarán abiertas del miércoles 23 de septiembre al viernes 16 de octubre de 2026. La inscripción extemporánea estará habilitada del sábado 17 al miércoles 21 de octubre de 2026. El registro se realiza en el portal web del Comité Electoral.",
  },
]

export default function ComunicadosPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="mx-auto w-full max-w-4xl py-10 px-4 sm:px-6 space-y-8"
        
      >
        {/* Encabezado Oficial */}
        <PageHeader
          category="Transparencia y Publicaciones"
          icon={Megaphone}
          title="Comunicados y Resoluciones"
          description="Avisos normativos fechados, actas, resoluciones y acuerdos con trazabilidad y plena validez legal emitida por el Comité Electoral de la EPIS."
          withBorder
        />

        {/* Listado de publicaciones con animación escalonada */}
        <div className="space-y-5">
          {PUBLICACIONES.map((item, idx) => {
            const isResolucion = item.tipo === "Resolución"

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.08 }}
              >
                <Card className="transition-all duration-200 border-[var(--border)] bg-card hover:border-[var(--brand-gold)] shadow-none hover:shadow-sm">
                  <CardHeader className="p-5 sm:p-6 pb-3">
                    {/* Metadatos superiores: Número de resolución/comunicado y Fecha */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="gap-1.5 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide bg-[var(--secondary)] text-[var(--brand-ink)] border border-[var(--border)]"
                        >
                          <Tag className="size-3 text-[var(--brand-gold)]" />
                          {item.numero}
                        </Badge>

                        <Badge
                          className={
                            isResolucion
                              ? "bg-[var(--brand-navy)] text-white text-[10px] font-medium border-transparent"
                              : "bg-[var(--brand-gold-soft)] text-[var(--brand-ink)] border-[var(--brand-gold)]/50 text-[10px] font-medium"
                          }
                        >
                          {isResolucion ? (
                            <span className="flex items-center gap-1 px-2 py-1">
                              <ScrollText className="size-3" />
                              {item.tipo}
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 px-2 py-1">
                              <BellRing className="size-3 text-[var(--brand-gold)]" />
                              {item.tipo}
                            </span>
                          )}
                        </Badge>
                      </div>

                      <CardDescription className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]">
                        <CalendarDays className="size-3.5 text-[var(--brand-gold)]" />
                        <span>{item.fecha}</span>
                      </CardDescription>
                    </div>

                    {/* Título de la publicación */}
                    <CardTitle className="text-lg sm:text-xl font-semibold text-[var(--brand-ink)] leading-snug tracking-tight">
                      {item.titulo}
                      {item.version && <span className="ml-2 inline-block text-xs font-normal text-muted-foreground">({item.version})</span>}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-5 sm:p-6 pt-0 space-y-4">
                    {/* Resumen explicativo */}
                    <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {item.resumen}
                    </p>

                    {item.enlaces && (
                      <ul className="flex flex-wrap gap-2 border-t border-[var(--border)]/70 pt-3">
                        {item.enlaces.map(({ href, texto }) => (
                          <li key={href}>
                            <Link href={href} className="inline-flex min-h-9 items-center rounded-md border border-[var(--border)] px-3 text-sm font-medium text-[var(--brand-ink)] transition-colors hover:bg-[var(--secondary)]">
                              {texto}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Imagen adjunta opcional */}
                    {item.imagenUrl && (
                      <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--secondary)]">
                        <img
                          src={item.imagenUrl}
                          alt={item.titulo}
                          className="w-full object-cover max-h-72"
                        />
                      </div>
                    )}

                    {/* Botón de descarga de documento adjunto */}
                    {item.archivoUrl && (
                      <div className="pt-2 border-t border-[var(--border)]/70 flex items-center justify-between">
                        <span className="text-xs font-mono text-[var(--muted-foreground)] hidden sm:inline">
                          Documento oficial en PDF
                        </span>

                        <a
                          href={item.archivoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-md border border-[var(--border)] px-3 text-sm font-medium text-[var(--brand-ink)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--secondary)] sm:w-auto"
                        >
                          <FileText className="size-3.5 text-[var(--brand-gold)]" />
                          <span>Ver comunicado oficial (PDF)</span>
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Panel de Fe Pública y Notificación Legal */}
        <div className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--secondary)] p-4 sm:p-5 flex items-start gap-3.5">
          <ShieldCheck className="size-5 text-[var(--brand-ink)] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
            <p className="font-semibold text-[var(--brand-ink)]">
              Efectos de Notificación y Validez Publicitaria
            </p>
            <p>
              Toda publicación efectuada en este portal oficial surte efectos legales de notificación a la comunidad universitaria y personeros de lista a partir de la fecha y hora de su fijación digital, conforme al Reglamento General de Elecciones.
            </p>
          </div>
        </div>
      </div>
    </MotionConfig>
  )
}
