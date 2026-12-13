export function plazasOcupadas(reservas, fecha, hora) {
  return reservas.filter((r) => r.fecha === fecha && r.hora === hora).length
}

// La reserva de un alumno a una hora, si la tiene
export function reservaDe(reservas, fecha, hora, alumno) {
  return reservas.find((r) => r.fecha === fecha && r.hora === hora && r.alumno === alumno)
}
