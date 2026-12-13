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

// Los turnos de ejemplo se ponen en la semana en que se abre la app por primera vez
const LUNES = lunesDe(laborableDesde(hoy()))

export const DATOS_INICIALES = {
  turnos: [
    { id: 't1', asignatura: 'Electrónica Analógica', profesor: 'Marta Ruiz', grupo: 'A', fecha: LUNES, inicio: 9, fin: 11 },
    { id: 't2', asignatura: 'Sistemas Digitales', profesor: 'Jesús Hermoso', grupo: 'B', fecha: sumarDias(LUNES, 1), inicio: 11, fin: 13 },
    { id: 't3', asignatura: 'Microcontroladores', profesor: 'Ana Gil', grupo: 'A', fecha: sumarDias(LUNES, 3), inicio: 15, fin: 17 },
  ],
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
