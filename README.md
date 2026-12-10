# Laboratorio de Electrónica

Aplicación móvil hecha con **React Native** (Expo) para gestionar el laboratorio de electrónica: turnos de clase, reservas de acceso libre, inventario de material y puestos de trabajo. Tiene tres roles: **administrador**, **profesor** y **alumno**.

Práctica de Evaluación Continua 3 de *Diseño y despliegue de aplicaciones multiplataforma*.

<p>
  <img src="capturas/turnos/04-turno-editado.jpg" width="200" alt="Turnos">
  <img src="capturas/acceso-libre/01-reserva-alumno.jpg" width="200" alt="Acceso libre">
  <img src="capturas/inventario/01-lista-y-aviso-stock-bajo.jpg" width="200" alt="Inventario">
  <img src="capturas/puestos/08-puesto-averiado.jpg" width="200" alt="Plano de puestos">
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

No hay inicio de sesión. El rol se cambia con el botón **«Rol: …»** de la cabecera, que pasa de alumno a profesor y de profesor a administrador. Así se pueden enseñar los tres roles en el mismo móvil.

| | Alumno | Profesor | Administrador |
|---|:---:|:---:|:---:|
| Ver turnos, plano e inventario | Sí | Sí | Sí |
| Crear, editar y eliminar turnos | | | Sí |
| Reservar y cancelar plaza de acceso libre | Sí | | |
| Alta, baja y modificación de material; préstamos | | | Sí |
| Indicar el material que necesita una asignatura | | Sí | Sí |
| Asignar y liberar puestos | | | Sí |
| Notificar incidencias en un puesto | Sí | Sí | Sí |
| Abrir y cerrar partes de reparación | | | Sí |

## Funcionalidades

La app tiene cuatro pestañas, una por cada módulo del enunciado.

### 1. Turnos

- **Lista semanal** de lunes a viernes con los turnos de cada día: franja, asignatura, profesor y grupo.
- **Crear, editar y eliminar** turnos fijos. Antes de eliminar se pide confirmación.
- **Sin solapamientos:** las franjas son fijas, de 2 horas (09-11, 11-13, 15-17 y 17-19), y no se permiten dos turnos el mismo día en la misma franja. Tampoco se puede poner un turno en una franja que ya tiene reservas de acceso libre.

### 2. Acceso libre

- Muestra solo las **franjas sin clase**, que se calculan a partir de los turnos.
- El alumno escribe su nombre y **reserva o cancela** su plaza.
- **Aforo máximo** de 6 plazas por franja, una por puesto. Cuando se llena, la franja aparece como «Completo».
- Si el administrador le asigna un puesto, el alumno lo ve en su reserva: «Puesto asignado: Puesto N».

### 3. Inventario

Tiene tres secciones: Material, Préstamos y Por asignatura.

- **Material:** listado con nombre, categoría, cantidad, estado y ubicación.
- **Alta, baja y modificación**, con comprobaciones:
  - no se repiten nombres;
  - las cantidades tienen que ser números enteros;
  - no se puede dar de baja un material con préstamos sin devolver.
- **Búsqueda y filtros:** buscador por nombre, filtro por categoría y filtro por estado («Stock bajo» y «Defectuosos»).
- **Aviso de stock bajo:** cada material tiene un stock mínimo. Si la cantidad baja de ese mínimo, sale un aviso arriba y una etiqueta en el material.
- **Defectuosos:** se marcan con un interruptor. Un material defectuoso no se puede prestar.
- **Préstamos y devoluciones:** al prestar, el stock baja; al devolver, vuelve a subir. Cada préstamo guarda la persona y la fecha.
- **Por asignatura:** el profesor indica qué material necesita cada asignatura y cuántas unidades. Si no hay stock suficiente, aparece «Stock insuficiente» junto con el stock actual.

### 4. Puestos de trabajo

Tiene dos secciones: Mapa e Incidencias y partes.

- **Mapa:** un **plano del aula** con pizarra, mesa del profesor, dos bancadas de tres puestos con sus sillas, los armarios del inventario y la entrada.
  - Cada puesto tiene el color de su estado: libre (verde), ocupado (azul), reservado (naranja) o averiado (rojo).
  - Una leyenda indica cuántos puestos hay en cada estado.
  - El plano corresponde al día y la franja que se eligen arriba.
- **Asignación:** al pulsar un puesto, el administrador lo asigna al turno de esa franja (pasa a *ocupado*) o a una reserva de acceso libre (pasa a *reservado*). También puede liberarlo.
- **Incidencias:** cualquier rol puede notificar una incidencia desde el puesto.
- **Partes de reparación:** el administrador abre un parte y lo pasa de *abierto* a *en reparación* y después a *resuelto*. Mientras no está resuelto, el puesto aparece **averiado** y no se puede asignar.

## Requisitos técnicos

| Requisito | Cómo se cumple |
|---|---|
| React Native | Expo SDK 58: React Native 0.88 y React 19. |
| Componentes funcionales y Hooks | Todo son componentes funcionales con `useState`, `useEffect` y `useContext`, además de `useWindowDimensions` y `useSafeAreaInsets`. |
| Estado global | Context API: `AppContext`, con el hook propio `useApp()`. Guarda el rol, el usuario y todos los datos de la app. |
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
│   ├── PlanoLaboratorio.js Plano del aula
│   ├── HojaModal.js        Hoja inferior para los formularios
│   ├── Pulsable.js         Botón con respuesta al tocarlo
│   └── ...                 Formularios, listas y detalle de cada módulo
├── context/AppContext.js   Estado global y persistencia con AsyncStorage
├── data/datosIniciales.js  Roles, días, franjas, aforo y datos de ejemplo
├── utils/                  Lógica sin interfaz: solapes, plazas, estado de puestos...
└── estilos.js              Colores y estilos comunes
capturas/                   Capturas de la app en el móvil, por módulo
```

## Decisiones de diseño

- **Franjas fijas de 2 horas.** Simplifican el horario del laboratorio y hacen sencilla la comprobación de solapes: dos turnos se solapan si coinciden en día y franja.
- **Aforo de 6 plazas,** igual al número de puestos. El enunciado no fija una cifra.
- **El estado de un puesto se calcula, no se guarda.** Sale de los partes, las asignaciones, los turnos y las reservas, así que nunca puede quedar desincronizado. Por ejemplo, al resolver un parte, el puesto vuelve solo a libre.
- **Cambio de rol sin login,** para poder enseñar los tres roles en la demostración. En una versión real habría autenticación.
- **Datos locales en cada dispositivo** con AsyncStorage, que es la opción del enunciado que no necesita servidor.

## Capturas

Todas están hechas en un móvil Android con Expo Go:

- [Turnos](capturas/turnos): formulario con teclado, error de solapamiento, edición y eliminación con confirmación.
- [Acceso libre](capturas/acceso-libre): reserva del alumno y vista del profesor.
- [Inventario](capturas/inventario): aviso de stock bajo, búsqueda, filtros, alta, defectuosos, préstamos y material por asignatura.
- [Puestos](capturas/puestos): plano del aula, asignación, incidencias, partes de reparación y los cuatro estados.
