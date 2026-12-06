export const sufragio = {
  inicio: Date.parse("2026-12-11T09:30:00-05:00"),
  cierre: Date.parse("2026-12-11T15:00:00-05:00"),
  fechaYHora: "11 dic. · 9:30 a. m.",
}

export const justificaciones = {
  inicioOrdinario: Date.parse("2026-12-06T00:00:00-05:00"),
  finOrdinario: Date.parse("2026-12-09T00:00:00-05:00"),
  plazoOrdinario: "martes 8 de diciembre a las 23:59",
  inicioEmergencias: Date.parse("2026-12-11T00:00:00-05:00"),
  plazoEmergencias: "viernes 11 de diciembre antes de las 3:00 p. m.",
  finVotoAnticipado: Date.parse("2026-12-10T18:00:00-05:00"),
  correo: "ceiscomitelectoral01@gmail.com",
}

export function plazoJustificacion(ahora: number) {
  if (ahora >= justificaciones.inicioOrdinario && ahora < justificaciones.finOrdinario) {
    return "ordinario"
  }
  if (ahora >= justificaciones.inicioEmergencias && ahora < sufragio.cierre) {
    return "emergencias"
  }
  return "cerrado"
}
