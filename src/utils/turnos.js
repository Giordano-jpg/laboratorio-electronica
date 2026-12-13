import { HORA_APERTURA, HORA_CIERRE } from '../data/datosIniciales'

// Turnos de un día, ordenados por hora
export const turnosDelDia = (turnos, fecha) =>
  turnos.filter((t) => t.fecha === fecha).sort((a, b) => a.inicio - b.inicio)

// Turno de clase que hay a una hora (o undefined si es de acceso libre)
export const turnoA = (turnos, fecha, hora) =>
  turnos.find((t) => t.fecha === fecha && t.inicio <= hora && hora < t.fin)

// Dos turnos se solapan si son el mismo día y sus horas se cruzan (ignorarId sirve al editar)
export const turnoQueSolapa = (turnos, nuevo, ignorarId) =>
  turnos.find(
    (t) => t.id !== ignorarId && t.fecha === nuevo.fecha && t.inicio < nuevo.fin && nuevo.inicio < t.fin
  )

// Horas del día en orden: cada clase como un bloque (desde-hasta) y cada hora sin clase suelta
export function filasDelDia(turnos, fecha) {
  const filas = []
  let hora = HORA_APERTURA
  while (hora < HORA_CIERRE) {
    const turno = turnoA(turnos, fecha, hora)
    if (turno) {
      filas.push({ turno, desde: hora, hasta: Math.min(turno.fin, HORA_CIERRE) })
      hora = turno.fin
    } else {
      filas.push({ hora })
      hora += 1
    }
  }
  return filas
}
