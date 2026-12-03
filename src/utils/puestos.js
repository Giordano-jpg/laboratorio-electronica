// Turno de clase que hay en una franja (o undefined si es de acceso libre)
export const turnoEn = (datos, dia, franja) =>
  datos.turnos.find((t) => t.dia === dia && t.franja === franja)

// Reservas de una franja a las que todavía no se ha asignado un puesto
export const reservasSinPuesto = (datos, dia, franja) =>
  datos.reservas.filter(
    (r) =>
      r.dia === dia &&
      r.franja === franja &&
      !datos.asignaciones.some((a) => a.tipo === 'reserva' && a.refId === r.id)
  )

// Estado de un puesto en una franja: averiado, ocupado (turno), reservado o libre.
// Se calcula a partir de los datos, así nunca queda desincronizado.
export function estadoPuesto(datos, puesto, dia, franja) {
  if (datos.partes.some((p) => p.puestoId === puesto.id && p.estado !== 'resuelto')) {
    return { estado: 'averiado', detalle: 'Parte de reparación abierto' }
  }
  for (const a of datos.asignaciones.filter((a) => a.puestoId === puesto.id)) {
    if (a.tipo === 'turno') {
      const t = datos.turnos.find((t) => t.id === a.refId)
      if (t && t.dia === dia && t.franja === franja) {
        return { estado: 'ocupado', detalle: `${t.asignatura}, grupo ${t.grupo}`, asignacion: a }
      }
    } else {
      const r = datos.reservas.find((r) => r.id === a.refId)
      if (r && r.dia === dia && r.franja === franja) {
        return { estado: 'reservado', detalle: r.alumno, asignacion: a }
      }
    }
  }
  return { estado: 'libre', detalle: '' }
}

export const SIGUIENTE_ESTADO_PARTE = { abierto: 'en reparación', 'en reparación': 'resuelto' }
