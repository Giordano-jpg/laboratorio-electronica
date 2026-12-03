export const stockBajo = (material) => material.cantidad < material.minimo

// Convierte el texto de un campo numérico en un entero >= 0 (o null si no vale)
export function aEntero(texto) {
  const n = Number(texto)
  return Number.isInteger(n) && n >= 0 ? n : null
}
