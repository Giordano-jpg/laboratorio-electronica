import { turnoA } from './turnos'

// Turno de clase que hay a esa hora (o undefined si es de acceso libre)
export const turnoEn = (datos, fecha, hora) => turnoA(datos.turnos, fecha, hora)

// Reservas de esa hora a las que todavía no se ha asignado un puesto
export const reservasSinPuesto = (datos, fecha, hora) =>
  datos.reservas.filter(
    (r) =>
      r.fecha === fecha &&
      r.hora === hora &&
      !datos.asignaciones.some((a) => a.tipo === 'reserva' && a.refId === r.id)
  )

// Estado de un puesto en una fecha y hora: averiado, ocupado (turno), reservado o libre.
// Se calcula a partir de los datos, así nunca queda desincronizado.
export function estadoPuesto(datos, puesto, fecha, hora) {
  if (datos.partes.some((p) => p.puestoId === puesto.id && p.estado !== 'resuelto')) {
    return { estado: 'averiado', detalle: 'Parte de reparación abierto' }
  }
  for (const a of datos.asignaciones.filter((a) => a.puestoId === puesto.id)) {
    if (a.tipo === 'turno') {
      const t = datos.turnos.find((t) => t.id === a.refId)
      if (t && t.fecha === fecha && t.inicio <= hora && hora < t.fin) {
        return { estado: 'ocupado', detalle: `${t.asignatura}, grupo ${t.grupo}`, asignacion: a }
      }
    } else {
      const r = datos.reservas.find((r) => r.id === a.refId)
      if (r && r.fecha === fecha && r.hora === hora) {
        return { estado: 'reservado', detalle: r.alumno, asignacion: a }
      }
    }
  }
  return { estado: 'libre', detalle: '' }
}

export const SIGUIENTE_ESTADO_PARTE = { abierto: 'en reparación', 'en reparación': 'resuelto' }
