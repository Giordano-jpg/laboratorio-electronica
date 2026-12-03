import { FRANJAS } from '../data/datosIniciales'

// Franjas de un día en las que no hay clase
export function franjasLibres(turnos, dia) {
  return FRANJAS.filter((franja) => !turnos.some((t) => t.dia === dia && t.franja === franja))
}

export function plazasOcupadas(reservas, dia, franja) {
  return reservas.filter((r) => r.dia === dia && r.franja === franja).length
}

// La reserva de un alumno en una franja, si la tiene
export function reservaDe(reservas, dia, franja, alumno) {
  return reservas.find((r) => r.dia === dia && r.franja === franja && r.alumno === alumno)
}
