export const ROLES = ['alumno', 'profesor', 'admin']

// Nombre que se muestra de cada rol
export const NOMBRE_ROL = { alumno: 'Alumno', profesor: 'Profesor', admin: 'Administrador' }

export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']

// Cada turno ocupa una franja completa, así dos turnos se solapan si coinciden día y franja
export const FRANJAS = ['09:00-11:00', '11:00-13:00', '15:00-17:00', '17:00-19:00']

export const AFORO_MAXIMO = 6

export const ASIGNATURAS = [
  'Electrónica Analógica',
  'Sistemas Digitales',
  'Microcontroladores',
]

export const DATOS_INICIALES = {
  turnos: [
    { id: 't1', asignatura: 'Electrónica Analógica', profesor: 'Marta Ruiz', grupo: 'A', dia: 'Lunes', franja: '09:00-11:00' },
    { id: 't2', asignatura: 'Sistemas Digitales', profesor: 'Luis Prado', grupo: 'B', dia: 'Martes', franja: '11:00-13:00' },
    { id: 't3', asignatura: 'Microcontroladores', profesor: 'Ana Gil', grupo: 'A', dia: 'Jueves', franja: '15:00-17:00' },
  ],
  reservas: [],
  material: [
    { id: 'm1', nombre: 'Resistencia 1kΩ', categoria: 'Componentes', cantidad: 200, minimo: 50, estado: 'operativo', ubicacion: 'Armario A' },
    { id: 'm2', nombre: 'Osciloscopio', categoria: 'Instrumentos', cantidad: 6, minimo: 2, estado: 'operativo', ubicacion: 'Estantería 1' },
    { id: 'm3', nombre: 'Arduino UNO', categoria: 'Placas', cantidad: 4, minimo: 5, estado: 'operativo', ubicacion: 'Armario B' },
  ],
  necesidades: [],
  prestamos: [],
  puestos: [
    { id: 'p1', nombre: 'Puesto 1', estado: 'libre' },
    { id: 'p2', nombre: 'Puesto 2', estado: 'libre' },
    { id: 'p3', nombre: 'Puesto 3', estado: 'libre' },
    { id: 'p4', nombre: 'Puesto 4', estado: 'libre' },
    { id: 'p5', nombre: 'Puesto 5', estado: 'libre' },
    { id: 'p6', nombre: 'Puesto 6', estado: 'libre' },
  ],
  asignaciones: [],
  incidencias: [],
  partes: [],
}
