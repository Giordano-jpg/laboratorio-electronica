import { useState } from 'react'
import { FlatList, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { ASIGNATURAS } from '../data/datosIniciales'
import { aEntero } from '../utils/inventario'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'
import Pulsable from './Pulsable'
import Campo, { AvisoErrores } from './Campo'
import { nuevoId } from '../utils/id'

// Material del que cada asignatura necesita tener stock
export default function Necesidades() {
  const { rol, datos, actualizar } = useApp()
  const [asignatura, setAsignatura] = useState(ASIGNATURAS[0])
  const [nombreMaterial, setNombreMaterial] = useState('')
  const [cantidad, setCantidad] = useState('1')
  // Un aviso por campo: material y cantidad
  const [errores, setErrores] = useState({})

  // Al cambiar un campo se quita su aviso
  const cambiar = (campo, setValor) => (valor) => {
    setValor(valor)
    setErrores((e) => ({ ...e, [campo]: undefined }))
  }

  const puedeEditar = rol === 'profesor' || rol === 'admin'
  const materialDe = (id) => datos.material.find((m) => m.id === id)

  const anadir = () => {
    const material = datos.material.find((m) => m.nombre === nombreMaterial)
    const unidades = aEntero(cantidad)
    const nuevosErrores = {}
    if (!material) nuevosErrores.material = 'Toca el material que necesita la asignatura.'
    else if (datos.necesidades.some((n) => n.asignatura === asignatura && n.materialId === material.id)) {
      nuevosErrores.material = `${asignatura} ya tiene indicado ${material.nombre}: quítalo abajo si quieres cambiarlo.`
    }
    if (unidades === null || unidades < 1) nuevosErrores.cantidad = 'Escribe un número entero mayor que 0.'
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores)
      return
    }
    actualizar('necesidades', (lista) => [
      ...lista,
      { id: nuevoId(), asignatura, materialId: material.id, cantidad: unidades },
    ])
    setNombreMaterial('')
    setCantidad('1')
    setErrores({})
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
              <Campo etiqueta="Asignatura">
                <Opciones opciones={ASIGNATURAS} valor={asignatura} onCambiar={cambiar('material', setAsignatura)} />
              </Campo>
              <Campo etiqueta="Material" error={errores.material}>
                <Opciones
                  opciones={datos.material.map((m) => m.nombre)}
                  valor={nombreMaterial}
                  onCambiar={cambiar('material', setNombreMaterial)}
                />
              </Campo>
              <Campo etiqueta="Unidades necesarias" error={errores.cantidad}>
                <TextInput
                  style={[estilos.input, errores.cantidad && estilos.inputError]}
                  value={cantidad}
                  onChangeText={cambiar('cantidad', setCantidad)}
                  keyboardType="numeric"
                  placeholder="Unidades necesarias"
                />
              </Campo>
              <AvisoErrores errores={errores} />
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
