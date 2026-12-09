import { useState } from 'react'
import { FlatList, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { aEntero } from '../utils/inventario'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'
import Pulsable from './Pulsable'
import { nuevoId } from '../utils/id'

export default function Prestamos() {
  const { rol, datos, actualizar } = useApp()
  const [nombreMaterial, setNombreMaterial] = useState('')
  const [persona, setPersona] = useState('')
  const [cantidad, setCantidad] = useState('1')
  const [error, setError] = useState('')

  const esAdmin = rol === 'admin'
  // Un material defectuoso no se puede prestar
  const prestables = datos.material.filter((m) => m.estado === 'operativo' && m.cantidad > 0)
  const nombreDe = (id) => datos.material.find((m) => m.id === id)?.nombre ?? 'Material eliminado'

  const registrar = () => {
    const material = prestables.find((m) => m.nombre === nombreMaterial)
    const unidades = aEntero(cantidad)
    if (!material) {
      setError('Elige un material')
      return
    }
    if (!persona.trim()) {
      setError('Indica a quién se presta')
      return
    }
    if (unidades === null || unidades < 1) {
      setError('La cantidad debe ser un entero mayor que 0')
      return
    }
    if (unidades > material.cantidad) {
      setError(`Solo quedan ${material.cantidad} unidades`)
      return
    }
    actualizar('material', (lista) =>
      lista.map((m) => (m.id === material.id ? { ...m, cantidad: m.cantidad - unidades } : m))
    )
    actualizar('prestamos', (lista) => [
      ...lista,
      {
        id: nuevoId(),
        materialId: material.id,
        persona: persona.trim(),
        cantidad: unidades,
        fecha: new Date().toLocaleDateString('es-ES'),
        devuelto: false,
      },
    ])
    setNombreMaterial('')
    setPersona('')
    setCantidad('1')
    setError('')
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

  // Los más recientes primero
  const ordenados = [...datos.prestamos].reverse()

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={ordenados}
        keyExtractor={(p) => p.id}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          esAdmin ? (
            <View style={styles.formulario}>
              <Text style={estilos.titulo}>Registrar préstamo</Text>
              {prestables.length === 0 ? (
                <Text style={estilos.suave}>No hay material operativo con stock.</Text>
              ) : (
                <Opciones
                  opciones={prestables.map((m) => m.nombre)}
                  valor={nombreMaterial}
                  onCambiar={setNombreMaterial}
                />
              )}
              <TextInput style={estilos.input} value={persona} onChangeText={setPersona} placeholder="Persona" />
              <TextInput
                style={estilos.input}
                value={cantidad}
                onChangeText={setCantidad}
                keyboardType="numeric"
                placeholder="Cantidad"
              />
              {error ? <Text style={estilos.error}>{error}</Text> : null}
              <Pulsable style={estilos.boton} onPress={registrar}>
                <Text style={estilos.botonTexto}>Registrar préstamo</Text>
              </Pulsable>
            </View>
          ) : (
            <Text style={estilos.suave}>Solo el administrador registra préstamos y devoluciones.</Text>
          )
        }
        ListEmptyComponent={<Text style={estilos.suave}>No hay préstamos registrados.</Text>}
        renderItem={({ item: p }) => (
          <View style={[estilos.tarjeta, styles.fila]}>
            <View style={styles.datos}>
              <Text style={styles.nombre}>
                {nombreDe(p.materialId)} × {p.cantidad}
              </Text>
              <Text style={estilos.suave}>
                {p.persona} · {p.fecha}
              </Text>
              <Text style={p.devuelto ? estilos.suave : styles.pendiente}>
                {p.devuelto ? 'Devuelto' : 'Pendiente de devolver'}
              </Text>
            </View>
            {esAdmin && !p.devuelto && (
              <Pulsable style={styles.devolver} onPress={() => devolver(p)}>
                <Text style={estilos.botonTexto}>Devolver</Text>
              </Pulsable>
            )}
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: { gap: 8, marginBottom: 8 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  datos: { flexShrink: 1 },
  nombre: { color: colores.texto, fontWeight: '600' },
  pendiente: { color: colores.aviso, fontWeight: '600' },
  devolver: { backgroundColor: colores.primario, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
})
