# Laboratorio de Electrónica

Aplicación móvil hecha con **React Native** (Expo) para gestionar el laboratorio de electrónica: turnos de clase, reservas de acceso libre, inventario de material y puestos de trabajo. Tiene tres roles: **administrador**, **profesor** y **alumno**.

Práctica de Evaluación Continua 3 de *Diseño y despliegue de aplicaciones multiplataforma*.

<p>
  <img src="capturas/turnos/01-calendario-semana.jpg" width="200" alt="Turnos: vista de semana">
  <img src="capturas/acceso-libre/01-vista-dia-alumno.jpg" width="200" alt="Acceso libre: vista de día">
  <img src="capturas/inventario/01-prestamo-de-la-alumna.jpg" width="200" alt="Préstamos de una alumna">
  <img src="capturas/puestos/01-puestos-asignados-a-la-clase.jpg" width="200" alt="Plano de puestos">
</p>

## Cómo ejecutarla

Hace falta **Node.js 20 o superior** y, en el móvil, la app **Expo Go** (compatible con Expo SDK 58).

```bash
git clone https://github.com/Giordano-jpg/laboratorio-electronica.git
cd laboratorio-electronica
npm install
npx expo start
```

- **En el móvil:** escanea el código QR que aparece en la terminal. En Android, desde Expo Go; en iOS, con la cámara. El móvil y el ordenador tienen que estar en la misma red; si no lo están, usa `npx expo start --tunnel`.
- **En el navegador:** pulsa `w` en la terminal.

No necesita cuentas ni servidor: la app arranca con datos de ejemplo y guarda los cambios en el propio dispositivo. El administrador puede volver a los datos de ejemplo con **Restablecer datos de ejemplo**, al final de la pantalla de Turnos.

## Roles

No hay inicio de sesión. El botón de la cabecera muestra quién está usando la app (por ejemplo, «Lucía · Alumna») y, al pulsarlo, se elige otro usuario de la lista: un administrador, tres profesores y tres alumnos. Así se pueden enseñar los tres roles en el mismo móvil, y cada alumno tiene sus propias reservas y préstamos.

| | Alumno | Profesor | Administrador |
|---|:---:|:---:|:---:|
| Ver turnos, plano e inventario | Sí | Sí | Sí |
| Crear, editar y eliminar turnos | | | Sí |
| Reservar y cancelar plaza de acceso libre | Sí | | |
| Pedir material en préstamo | Sí | Sí | |
| Alta, baja y modificación de material; entregar y registrar préstamos | | | Sí |
| Indicar el material que necesita una asignatura | | Sí | Sí |
| Asignar y liberar puestos | | | Sí |
| Notificar incidencias en un puesto | Sí | Sí | Sí |
| Abrir y cerrar partes de reparación; eliminar incidencias | | | Sí |

## Funcionalidades

La app tiene cuatro pestañas, una por cada módulo del enunciado.

### 1. Turnos

- **Calendario como el de Google Calendar**, con tres vistas: **Mes**, **Semana** (de lunes a viernes, por horas) y **Día**. Las flechas avanzan o retroceden y «Hoy» vuelve a la fecha actual. Al pulsar un día del mes o de la semana se abre ese día.
- Cada clase aparece como un bloque de color que ocupa sus horas, con asignatura, profesor y grupo.
- **Crear, editar y eliminar** turnos: el administrador pulsa una hora libre del calendario (o «+ Nuevo turno») y el formulario sale con ese día y esa hora, y el profesor se elige de la lista. Para cambiarlos, el campo «Fecha y hora» abre el mismo calendario y se toca la nueva hora; la duración se elige aparte (de 1 a 4 horas). Antes de eliminar se pide confirmación.
- **Horario fijo de ejemplo:** cada asignatura tiene su clase a la misma hora todas las semanas, desde 4 semanas antes hasta 12 después de la semana actual. Cada clase es un turno con su fecha, así que se puede cambiar o eliminar una sola.
- **Sin solapamientos:** no se permiten dos turnos el mismo día con horas que se crucen. Tampoco se puede poner un turno a una hora que ya tiene reservas de acceso libre.

### 2. Acceso libre

- El mismo **calendario** (mes, semana y día). Las clases salen en gris y las **horas sin clase** en verde, que son las que se pueden reservar.
- En la vista de día, el alumno **reserva o cancela** su plaza en cada hora, a su nombre. Sus reservas salen en naranja y, debajo del calendario, en la lista **Tus reservas**, con el puesto asignado si lo hay.
- **Aforo máximo** de 6 plazas por hora, una por puesto. Cuando se llena, la hora aparece como «Completo».

### 3. Inventario

Tiene tres secciones: Material, Préstamos y Por asignatura.

- **Material:** listado con nombre, categoría, cantidad, estado y ubicación.
- **Alta, baja y modificación**, con comprobaciones:
  - no se repiten nombres;
  - las cantidades tienen que ser números enteros;
  - no se puede dar de baja un material con préstamos sin devolver o pedidos sin entregar.
- **Búsqueda y filtros:** buscador por nombre, filtro por categoría y filtro por estado («Stock bajo» y «Defectuosos»).
- **Aviso de stock bajo:** cada material tiene un stock mínimo. Si la cantidad baja de ese mínimo, sale un aviso arriba y una etiqueta en el material.
- **Defectuosos:** se marcan con un interruptor. Un material defectuoso no se puede prestar.
- **Préstamos y devoluciones, como en una biblioteca:** el alumno o el profesor pide el material y la cantidad; el administrador lo entrega (el stock baja) o lo rechaza, y al devolverlo (lo puede marcar quien lo tiene o el administrador) el stock vuelve a subir. El administrador también puede registrar un préstamo eligiendo a la persona. Cada uno ve sus préstamos y el administrador, todos; los ya devueltos se pueden quitar de la lista.
- **Por asignatura:** el profesor indica qué material necesita cada asignatura y cuántas unidades. Si no hay stock suficiente, aparece «Stock insuficiente» junto con el stock actual.

### 4. Puestos de trabajo

Tiene dos secciones: Mapa e Incidencias y partes.

- **Mapa:** un **plano del aula** con pizarra, mesa del profesor, dos bancadas de tres puestos con sus sillas, los armarios del inventario y la entrada.
  - Cada puesto tiene el color de su estado: libre (verde), ocupado (azul), reservado (naranja) o averiado (rojo).
  - Una leyenda indica cuántos puestos hay en cada estado.
  - El plano corresponde a la fecha y la hora elegidas arriba: el campo «Fecha y hora» abre el calendario y se toca la hora.
- **Asignación:** al pulsar un puesto, el administrador lo asigna al turno de esa hora (pasa a *ocupado*) o a una reserva de acceso libre (pasa a *reservado*). También puede liberarlo. Si a esa hora hay clase, con «Asignar los puestos libres a esta clase» los asigna todos de una vez.
- **Incidencias:** cualquier rol puede notificar una incidencia desde el puesto.
- **Partes de reparación:** el administrador abre un parte y lo pasa de *abierto* a *en reparación* y después a *resuelto*. Mientras no está resuelto, el puesto aparece **averiado** y no se puede asignar.
- **Eliminar:** el administrador puede borrar una incidencia junto con su parte, con confirmación. Los datos de ejemplo traen una ya resuelta para probarlo.

## Requisitos técnicos

| Requisito | Cómo se cumple |
|---|---|
| React Native | Expo SDK 58: React Native 0.88 y React 19. |
| Componentes funcionales y Hooks | Todo son componentes funcionales con `useState`, `useEffect` y `useContext`, además de `useWindowDimensions` y `useSafeAreaInsets`. |
| Estado global | Context API: `AppContext`, con el hook propio `useApp()`. Guarda el usuario actual (y con él, su rol) y todos los datos de la app. |
| Navegación | Expo Router: cada archivo de `src/app` es una pantalla y las cuatro se muestran como pestañas. |
| Listas con key única | `FlatList` con `keyExtractor` en las listas principales y `map` con `key` en los chips y en los puestos del plano. |
| Persistencia | AsyncStorage. Los datos se cargan al abrir la app y se guardan en cada cambio, solo después de haberse cargado, para no pisar lo guardado con los datos iniciales. |
| Interfaz adaptada a Android e iOS | Ver la lista de abajo. |

**Adaptación a Android e iOS:**
- **Iconos** de las pestañas nativos de cada sistema: SF Symbols en iOS y Material Symbols en Android.
- **Sombras** con `Platform.select`: `shadow*` en iOS y `elevation` en Android.
- **Formularios** en hojas inferiores con `KeyboardAvoidingView`, para que el teclado no tape los campos, y respetando la **zona segura** de la pantalla.
- **Componentes nativos:**
  - confirmaciones con `Alert`;
  - interruptor `Switch`;
  - **teclado numérico** en las cantidades;
  - botones con `Pressable`, que responden al tocarlos.

La app se ha probado en un móvil Android con Expo Go. Para iOS se ha comprobado que el proyecto compila con `npx expo export --platform ios`.

## Estructura del proyecto

```
src/
├── app/                    Pantallas (Expo Router)
│   ├── _layout.js          Pestañas, cabecera y proveedor del contexto
│   ├── index.js            Turnos
│   ├── libre.js            Acceso libre
│   ├── inventario.js       Inventario
│   └── puestos.js          Puestos de trabajo
├── components/             Componentes reutilizables
│   ├── CalendarioLaboratorio.js  Calendario por mes, semana y día (VistaMes, VistaSemana, VistaDia)
│   ├── SelectorFecha.js    Campo «Fecha y hora» que abre el calendario para tocar la hora
│   ├── PlanoLaboratorio.js Plano del aula
│   ├── HojaModal.js        Hoja inferior para los formularios
│   ├── Pulsable.js         Botón con respuesta al tocarlo
│   └── ...                 Formularios, listas y detalle de cada módulo
├── context/AppContext.js   Estado global y persistencia con AsyncStorage
├── data/datosIniciales.js  Usuarios, horario, aforo y datos de ejemplo
├── utils/                  Lógica sin interfaz: fechas, solapes, plazas, estado de puestos...
└── estilos.js              Colores y estilos comunes
capturas/                   Capturas de la app en el móvil, por módulo
```

## Decisiones de diseño

- **Horas en punto, de 9:00 a 19:00 y de lunes a viernes.** Un turno dura una o varias horas y una reserva de acceso libre, una hora. Así, dos turnos se solapan si son el mismo día y sus horas se cruzan.
- **Fechas guardadas como texto `AAAA-MM-DD`.** Se comparan directamente y se guardan tal cual en AsyncStorage.
- **Avisos en cada campo.** Si algo falla al guardar, el campo se marca en rojo y debajo se explica qué falta o qué está mal (por ejemplo, con qué turno se solapa).
- **Aforo de 6 plazas,** igual al número de puestos. El enunciado no fija una cifra.
- **El estado de un puesto se calcula, no se guarda.** Sale de los partes, las asignaciones, los turnos y las reservas, así que nunca puede quedar desincronizado. Por ejemplo, al resolver un parte, el puesto vuelve solo a libre.
- **Cambio de usuario sin login,** con usuarios de ejemplo, para poder enseñar los tres roles en la demostración. En una versión real habría autenticación.
- **Datos locales en cada dispositivo** con AsyncStorage, que es la opción del enunciado que no necesita servidor.

## Capturas

Todas están hechas en un móvil Android con Expo Go:

- [Turnos](capturas/turnos): calendario en vista de semana, como administrador.
- [Acceso libre](capturas/acceso-libre): vista de día de un alumno, con la clase en gris y las horas libres para reservar.
- [Inventario](capturas/inventario): préstamo de una alumna, pendiente de devolver.
- [Puestos](capturas/puestos): plano del aula con los seis puestos asignados a la clase de esa hora.
