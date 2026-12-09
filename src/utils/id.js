// Identificador único para cada elemento nuevo (la key de las listas)
export const nuevoId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
