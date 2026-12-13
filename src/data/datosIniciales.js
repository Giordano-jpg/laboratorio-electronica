import { hoy, laborableDesde, lunesDe, sumarDias } from '../utils/fechas'

// Usuarios de ejemplo. No hay login: se cambia de uno a otro con el botón de la cabecera
// (en una versión real habría autenticación). cargo es lo que se muestra junto al nombre.
export const USUARIOS = [
  { id: 'u1', nombre: 'Carlos Medina', rol: 'admin', cargo: 'Administrador' },
  { id: 'u2', nombre: 'Jesús Hermoso', rol: 'profesor', cargo: 'Profesor' },
  { id: 'u3', nombre: 'Marta Ruiz', rol: 'profesor', cargo: 'Profesora' },
  { id: 'u4', nombre: 'Ana Gil', rol: 'profesor', cargo: 'Profesora' },
  { id: 'u5', nombre: 'Lucía Martín', rol: 'alumno', cargo: 'Alumna' },
  { id: 'u6', nombre: 'Pablo Sanz', rol: 'alumno', cargo: 'Alumno' },
  { id: 'u7', nombre: 'Irene Gómez', rol: 'alumno', cargo: 'Alumna' },
]

// Horario del laboratorio, de lunes a viernes: los turnos y las reservas van por horas en punto
export const HORA_APERTURA = 9
export const HORA_CIERRE = 19

export const AFORO_MAXIMO = 6

export const ASIGNATURAS = [
  'Electrónica Analógica',
  'Sistemas Digitales',
  'Microcontroladores',
]

// Horario de ejemplo: cada asignatura tiene su clase fija a la misma hora todas las semanas.
// dia: 0 = lunes ... 4 = viernes. Se pone desde 4 semanas antes hasta 12 después de la semana
// en que se abre la app; cada clase es un turno con su fecha, así se puede cambiar o quitar una sola.
const HORARIO = [
  { asignatura: 'Electrónica Analógica', profesor: 'Marta Ruiz', grupo: 'A', dia: 0, inicio: 9, fin: 11 },
  { asignatura: 'Sistemas Digitales', profesor: 'Jesús Hermoso', grupo: 'B', dia: 1, inicio: 11, fin: 13 },
  { asignatura: 'Microcontroladores', profesor: 'Ana Gil', grupo: 'A', dia: 3, inicio: 15, fin: 17 },
]
const SEMANAS_ANTES = 4
const SEMANAS_DESPUES = 12
const LUNES = lunesDe(laborableDesde(hoy()))

const turnosDeEjemplo = []
for (let semana = -SEMANAS_ANTES; semana <= SEMANAS_DESPUES; semana++) {
  HORARIO.forEach(({ dia, ...clase }, n) => {
    // Los de esta semana son t1, t2 y t3; los de otras semanas llevan además su número de semana
    const id = semana === 0 ? `t${n + 1}` : `t${n + 1}-s${semana}`
    turnosDeEjemplo.push({ id, ...clase, fecha: sumarDias(LUNES, semana * 7 + dia) })
  })
}

export const DATOS_INICIALES = {
  turnos: turnosDeEjemplo,
  reservas: [],
  material: [
    { id: 'm1', nombre: 'Resistencia 1kΩ', categoria: 'Componentes', cantidad: 200, minimo: 50, estado: 'operativo', ubicacion: 'Armario A' },
    { id: 'm2', nombre: 'Osciloscopio', categoria: 'Instrumentos', cantidad: 6, minimo: 2, estado: 'operativo', ubicacion: 'Estantería 1' },
    { id: 'm3', nombre: 'Arduino UNO', categoria: 'Placas', cantidad: 4, minimo: 5, estado: 'operativo', ubicacion: 'Armario B' },
  ],
  necesidades: [],
  // Un pedido de ejemplo para ver cómo lo entrega o lo rechaza el administrador
  prestamos: [
    { id: 'pr1', materialId: 'm3', persona: 'Pablo Sanz', cantidad: 1, fecha: new Date().toLocaleDateString('es-ES'), pedido: true, devuelto: false },
  ],
  puestos: [
    { id: 'p1', nombre: 'Puesto 1', estado: 'libre' },
    { id: 'p2', nombre: 'Puesto 2', estado: 'libre' },
    { id: 'p3', nombre: 'Puesto 3', estado: 'libre' },
    { id: 'p4', nombre: 'Puesto 4', estado: 'libre' },
    { id: 'p5', nombre: 'Puesto 5', estado: 'libre' },
    { id: 'p6', nombre: 'Puesto 6', estado: 'libre' },
  ],
  asignaciones: [],
  // Una incidencia de ejemplo, ya reparada, para poder probar a eliminarla
  incidencias: [
    {
      id: 'i1',
      puestoId: 'p4',
      descripcion: 'La fuente de alimentación no enciende',
      autor: 'Marta Ruiz',
      fecha: new Date().toLocaleDateString('es-ES'),
    },
  ],
  partes: [
    { id: 'pa1', incidenciaId: 'i1', puestoId: 'p4', fecha: new Date().toLocaleDateString('es-ES'), estado: 'resuelto' },
  ],
}
