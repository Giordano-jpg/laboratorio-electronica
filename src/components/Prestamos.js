import { useState } from 'react'
import { FlatList, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { USUARIOS } from '../data/datosIniciales'
import { aEntero } from '../utils/inventario'
import { avisar, confirmar } from '../utils/confirmar'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'
import Pulsable from './Pulsable'
import Campo, { AvisoErrores } from './Campo'
import { nuevoId } from '../utils/id'

// A quién puede prestar el administrador: profesores y alumnos
const PERSONAS = USUARIOS.filter((u) => u.rol !== 'admin').map((u) => u.nombre)

// Préstamos como en una biblioteca: el alumno o el profesor pide material y el administrador
// lo entrega (baja el stock) o lo rechaza; al devolverlo, el stock vuelve a subir.
// El administrador también puede registrar un préstamo directamente. Lo devuelve quien lo tiene o el administrador.
// Un préstamo pedido tiene pedido: true hasta que se entrega.
export default function Prestamos() {
  const { rol, usuario, datos, actualizar } = useApp()
  const [nombreMaterial, setNombreMaterial] = useState('')
  const [persona, setPersona] = useState('')
  const [cantidad, setCantidad] = useState('1')
  // Un aviso por campo: material, persona y cantidad
  const [errores, setErrores] = useState({})

  const esAdmin = rol === 'admin'
  // Un material defectuoso no se puede prestar
  const prestables = datos.material.filter((m) => m.estado === 'operativo' && m.cantidad > 0)
  const nombreDe = (id) => datos.material.find((m) => m.id === id)?.nombre ?? 'Material eliminado'

  // Al cambiar un campo se quita su aviso
  const cambiar = (campo, setValor) => (valor) => {
    setValor(valor)
    setErrores((e) => ({ ...e, [campo]: undefined }))
  }

  const bajarStock = (materialId, unidades) =>
    actualizar('material', (lista) =>
      lista.map((m) => (m.id === materialId ? { ...m, cantidad: m.cantidad - unidades } : m))
    )

  // El administrador registra el préstamo (se entrega ya) y el resto lo pide
  const enviar = () => {
    const material = prestables.find((m) => m.nombre === nombreMaterial)
    const unidades = aEntero(cantidad)
    const nuevosErrores = {}
    if (!material) nuevosErrores.material = 'Toca el material que quieres.'
    if (esAdmin && !persona) nuevosErrores.persona = 'Toca la persona a la que se presta.'
    if (unidades === null || unidades < 1) nuevosErrores.cantidad = 'Escribe un número entero mayor que 0.'
    else if (material && unidades > material.cantidad) {
      nuevosErrores.cantidad = `Solo quedan ${material.cantidad} unidades de ${material.nombre}.`
    }
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores)
      return
    }
    if (esAdmin) bajarStock(material.id, unidades)
    actualizar('prestamos', (lista) => [
      ...lista,
      {
        id: nuevoId(),
        materialId: material.id,
        persona: esAdmin ? persona : usuario.nombre,
        cantidad: unidades,
        fecha: new Date().toLocaleDateString('es-ES'),
        pedido: !esAdmin,
        devuelto: false,
      },
    ])
    setNombreMaterial('')
    setPersona('')
    setCantidad('1')
    setErrores({})
  }

  // El administrador entrega un pedido: se comprueba el stock en ese momento
  const entregar = (prestamo) => {
    const material = datos.material.find((m) => m.id === prestamo.materialId)
    if (!material || material.estado !== 'operativo' || material.cantidad < prestamo.cantidad) {
      avisar('No se puede entregar', `No hay ${prestamo.cantidad} unidades disponibles de ${nombreDe(prestamo.materialId)}.`)
      return
    }
    bajarStock(material.id, prestamo.cantidad)
    actualizar('prestamos', (lista) => lista.map((p) => (p.id === prestamo.id ? { ...p, pedido: false } : p)))
  }

  // Rechazar un pedido (administrador) o cancelarlo (quien lo pidió): se borra
  const quitar = (prestamo) => {
    actualizar('prestamos', (lista) => lista.filter((p) => p.id !== prestamo.id))
  }

  const quitarDevuelto = (prestamo) => {
    confirmar('Quitar préstamo', 'Se quitará de la lista este préstamo ya devuelto.', () => quitar(prestamo), 'Quitar')
  }

  const devolver = (prestamo) => {
    actualizar('prestamos', (lista) =>
      lista.map((p) => (p.id === prestamo.id ? { ...p, devuelto: true } : p))
    )
    actualizar('material', (lista) =>
      lista.map((m) =>
        m.id === prestamo.materialId ? { ...m, cantidad: m.cantidad + prestamo.cantidad } : m
      )
    )
  }

  // El administrador ve todos; el resto, solo los suyos. Los más recientes primero
  const visibles = [...datos.prestamos].reverse().filter((p) => esAdmin || p.persona === usuario.nombre)

  const estadoTexto = (p) => {
    if (p.pedido) return 'Pedido: pendiente de entregar'
    return p.devuelto ? 'Devuelto' : 'Pendiente de devolver'
  }

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={visibles}
        keyExtractor={(p) => p.id}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          <View style={styles.formulario}>
            <Text style={estilos.titulo}>{esAdmin ? 'Registrar préstamo' : 'Pedir material'}</Text>
            <Campo etiqueta="Material" error={errores.material}>
              {prestables.length === 0 ? (
                <Text style={estilos.suave}>No hay material operativo con stock.</Text>
              ) : (
                <Opciones
                  opciones={prestables.map((m) => m.nombre)}
                  valor={nombreMaterial}
                  onCambiar={cambiar('material', setNombreMaterial)}
                />
              )}
            </Campo>
            {esAdmin && (
              <Campo etiqueta="Persona" error={errores.persona}>
                <Opciones opciones={PERSONAS} valor={persona} onCambiar={cambiar('persona', setPersona)} />
              </Campo>
            )}
            <Campo etiqueta="Cantidad" error={errores.cantidad}>
              <TextInput
                style={[estilos.input, errores.cantidad && estilos.inputError]}
                value={cantidad}
                onChangeText={cambiar('cantidad', setCantidad)}
                keyboardType="numeric"
                placeholder="Cantidad"
              />
            </Campo>
            <AvisoErrores errores={errores} />
            <Pulsable style={estilos.boton} onPress={enviar}>
              <Text style={estilos.botonTexto}>{esAdmin ? 'Registrar préstamo' : 'Pedir préstamo'}</Text>
            </Pulsable>
            {!esAdmin && <Text style={[estilos.titulo, styles.titulo]}>Tus préstamos</Text>}
          </View>
        }
        ListEmptyComponent={
          <Text style={estilos.suave}>{esAdmin ? 'No hay préstamos registrados.' : 'Todavía no has pedido nada.'}</Text>
        }
        renderItem={({ item: p }) => (
          <View style={[estilos.tarjeta, styles.fila]}>
            <View style={styles.datos}>
              <Text style={styles.nombre}>
                {nombreDe(p.materialId)} × {p.cantidad}
              </Text>
              <Text style={estilos.suave}>
                {p.persona} · {p.fecha}
              </Text>
              <Text style={p.devuelto ? estilos.suave : styles.pendiente}>{estadoTexto(p)}</Text>
            </View>
            <View style={styles.acciones}>
              {esAdmin && p.pedido && (
                <>
                  <Pulsable style={styles.principal} onPress={() => entregar(p)}>
                    <Text style={estilos.botonTexto}>Entregar</Text>
                  </Pulsable>
                  <Pulsable style={styles.peligro} onPress={() => quitar(p)}>
                    <Text style={estilos.botonPeligroTexto}>Rechazar</Text>
                  </Pulsable>
                </>
              )}
              {!esAdmin && p.pedido && (
                <Pulsable style={styles.peligro} onPress={() => quitar(p)}>
                  <Text style={estilos.botonPeligroTexto}>Cancelar</Text>
                </Pulsable>
              )}
              {/* Devuelve quien lo tiene (en su lista solo salen los suyos) o el administrador */}
              {!p.pedido && !p.devuelto && (
                <Pulsable style={styles.principal} onPress={() => devolver(p)}>
                  <Text style={estilos.botonTexto}>Devolver</Text>
                </Pulsable>
              )}
              {/* Un préstamo ya devuelto se puede quitar de la lista para que no se acumulen */}
              {p.devuelto && (
                <Pulsable style={styles.secundario} onPress={() => quitarDevuelto(p)}>
                  <Text style={estilos.botonSecundarioTexto}>Quitar</Text>
                </Pulsable>
              )}
            </View>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: { gap: 8, marginBottom: 8 },
  titulo: { marginTop: 12 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  datos: { flexShrink: 1 },
  nombre: { color: colores.texto, fontWeight: '600' },
  pendiente: { color: colores.aviso, fontWeight: '600' },
  acciones: { gap: 6 },
  principal: { backgroundColor: colores.primario, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, alignItems: 'center' },
  secundario: { borderWidth: 1, borderColor: colores.borde, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, alignItems: 'center' },
  peligro: { borderWidth: 1, borderColor: colores.peligro, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, alignItems: 'center' },
})
