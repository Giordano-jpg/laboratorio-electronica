import { useState } from 'react'
import { FlatList, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { ASIGNATURAS } from '../data/datosIniciales'
import { aEntero } from '../utils/inventario'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'
import Pulsable from './Pulsable'
import { nuevoId } from '../utils/id'

// Material del que cada asignatura necesita tener stock
export default function Necesidades() {
  const { rol, datos, actualizar } = useApp()
  const [asignatura, setAsignatura] = useState(ASIGNATURAS[0])
  const [nombreMaterial, setNombreMaterial] = useState('')
  const [cantidad, setCantidad] = useState('1')
  const [error, setError] = useState('')

  const puedeEditar = rol === 'profesor' || rol === 'admin'
  const materialDe = (id) => datos.material.find((m) => m.id === id)

  const anadir = () => {
    const material = datos.material.find((m) => m.nombre === nombreMaterial)
    const unidades = aEntero(cantidad)
    if (!material) {
      setError('Elige un material')
      return
    }
    if (unidades === null || unidades < 1) {
      setError('La cantidad debe ser un entero mayor que 0')
      return
    }
    if (datos.necesidades.some((n) => n.asignatura === asignatura && n.materialId === material.id)) {
      setError('Esa asignatura ya tiene indicado ese material')
      return
    }
    actualizar('necesidades', (lista) => [
      ...lista,
      { id: nuevoId(), asignatura, materialId: material.id, cantidad: unidades },
    ])
    setNombreMaterial('')
    setCantidad('1')
    setError('')
  }

  const quitar = (id) => {
    actualizar('necesidades', (lista) => lista.filter((n) => n.id !== id))
  }

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={ASIGNATURAS}
        keyExtractor={(a) => a}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          puedeEditar ? (
            <View style={styles.formulario}>
              <Text style={estilos.titulo}>Indicar material necesario</Text>
              <Opciones opciones={ASIGNATURAS} valor={asignatura} onCambiar={setAsignatura} />
              <Opciones
                opciones={datos.material.map((m) => m.nombre)}
                valor={nombreMaterial}
                onCambiar={setNombreMaterial}
              />
              <TextInput
                style={estilos.input}
                value={cantidad}
                onChangeText={setCantidad}
                keyboardType="numeric"
                placeholder="Unidades necesarias"
              />
              {error ? <Text style={estilos.error}>{error}</Text> : null}
              <Pulsable style={estilos.boton} onPress={anadir}>
                <Text style={estilos.botonTexto}>Añadir</Text>
              </Pulsable>
            </View>
          ) : (
            <Text style={estilos.suave}>Solo profesores y administrador indican el material necesario.</Text>
          )
        }
        renderItem={({ item: nombre }) => {
          const lista = datos.necesidades.filter((n) => n.asignatura === nombre)
          return (
            <View style={styles.asignatura}>
              <Text style={estilos.titulo}>{nombre}</Text>
              {lista.length === 0 ? (
                <Text style={estilos.suave}>Sin material indicado</Text>
              ) : (
                lista.map((n) => {
                  const material = materialDe(n.materialId)
                  const insuficiente = material && material.cantidad < n.cantidad
                  return (
                    <View key={n.id} style={[estilos.tarjeta, styles.fila]}>
                      <View style={styles.datos}>
                        <Text style={styles.nombre}>
                          {material?.nombre} × {n.cantidad}
                        </Text>
                        <Text style={insuficiente ? styles.aviso : estilos.suave}>
                          {insuficiente ? 'Stock insuficiente · ' : ''}Stock actual: {material?.cantidad}
                        </Text>
                      </View>
                      {puedeEditar && (
                        <Pulsable style={styles.quitar} onPress={() => quitar(n.id)}>
                          <Text style={estilos.botonPeligroTexto}>Quitar</Text>
                        </Pulsable>
                      )}
                    </View>
                  )
                })
              )}
            </View>
          )
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: { gap: 8, marginBottom: 8 },
  asignatura: { marginTop: 12, gap: 6 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  datos: { flexShrink: 1 },
  nombre: { color: colores.texto, fontWeight: '600' },
  aviso: { color: colores.aviso, fontWeight: '600' },
  quitar: { borderWidth: 1, borderColor: colores.peligro, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
})
