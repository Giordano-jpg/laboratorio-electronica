// Dos turnos se solapan si coinciden en día y franja (ignorarId sirve al editar)
export function haySolape(turnos, dia, franja, ignorarId) {
  return turnos.some((t) => t.dia === dia && t.franja === franja && t.id !== ignorarId)
}
