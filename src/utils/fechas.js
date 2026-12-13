// Las fechas se guardan como texto 'AAAA-MM-DD' en hora local: así se comparan con < y >
// y se guardan tal cual en AsyncStorage. Los nombres en español se escriben a mano para que
// salgan igual en Android, iOS y web.
const DIAS_SEMANA = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
export const INICIALES_DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']
const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

const dos = (n) => String(n).padStart(2, '0')

const aTexto = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`
const aDate = (texto) => {
  const [anio, mes, dia] = texto.split('-').map(Number)
  return new Date(anio, mes - 1, dia)
}

export const hoy = () => aTexto(new Date())

export const sumarDias = (texto, dias) => {
  const d = aDate(texto)
  d.setDate(d.getDate() + dias)
  return aTexto(d)
}

// Día 1 del mes anterior (-1) o siguiente (1)
export const sumarMeses = (texto, meses) => {
  const d = aDate(texto)
  return aTexto(new Date(d.getFullYear(), d.getMonth() + meses, 1))
}

// 0 = lunes ... 6 = domingo (getDay() empieza en domingo)
export const diaSemana = (texto) => (aDate(texto).getDay() + 6) % 7
export const esFinDeSemana = (texto) => diaSemana(texto) >= 5
export const lunesDe = (texto) => sumarDias(texto, -diaSemana(texto))
export const mismoMes = (a, b) => a.slice(0, 7) === b.slice(0, 7)

// Día laborable anterior (paso -1) o siguiente (paso 1), saltando el fin de semana
export function otroDiaLaborable(texto, paso) {
  let fecha = sumarDias(texto, paso)
  while (esFinDeSemana(fecha)) fecha = sumarDias(fecha, paso)
  return fecha
}

// El mismo día si es de lunes a viernes; si no, el lunes siguiente
export const laborableDesde = (texto) => (esFinDeSemana(texto) ? sumarDias(lunesDe(texto), 7) : texto)

// Los cinco días laborables (de lunes a viernes) de la semana de una fecha
export const diasDeLaSemana = (texto) => [0, 1, 2, 3, 4].map((i) => sumarDias(lunesDe(texto), i))

// Semanas (de lunes a domingo) que forman la cuadrícula de un mes
export function semanasDelMes(texto) {
  const d = aDate(texto)
  const primero = aTexto(new Date(d.getFullYear(), d.getMonth(), 1))
  const ultimo = aTexto(new Date(d.getFullYear(), d.getMonth() + 1, 0))
  const semanas = []
  for (let lunes = lunesDe(primero); lunes <= ultimo; lunes = sumarDias(lunes, 7)) {
    semanas.push([0, 1, 2, 3, 4, 5, 6].map((i) => sumarDias(lunes, i)))
  }
  return semanas
}

// Textos para mostrar
export const diaDelMes = (texto) => Number(texto.slice(8, 10))
const nombreDia = (texto) => DIAS_SEMANA[diaSemana(texto)]
const diaYMes = (texto) => `${diaDelMes(texto)} de ${MESES[Number(texto.slice(5, 7)) - 1]}`
export const fechaLarga = (texto) => `${nombreDia(texto)} ${diaYMes(texto)}` // lunes 14 de diciembre
export function semanaDe(texto) {
  const [lunes, , , , viernes] = diasDeLaSemana(texto)
  const desde = mismoMes(lunes, viernes) ? diaDelMes(lunes) : diaYMes(lunes)
  return `${desde} - ${diaYMes(viernes)}` // 14 - 18 de diciembre
}
export const mesYAnio = (texto) => `${MESES[Number(texto.slice(5, 7)) - 1]} ${texto.slice(0, 4)}`
export const formatoHora = (hora) => `${dos(hora)}:00`
export const tramo = (inicio, fin) => `${formatoHora(inicio)}-${formatoHora(fin)}`
export const mayuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1)

// Horas en punto de 'desde' a 'hasta' (incluidas) como texto, para elegirlas con Opciones
export const horasEntre = (desde, hasta) =>
  Array.from({ length: hasta - desde + 1 }, (_, i) => formatoHora(desde + i))
export const aHora = (texto) => Number(texto.slice(0, 2)) // '09:00' -> 9
