import { useState } from 'react'
import { Modal, Pressable, ScrollView, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { aEntero } from '../utils/inventario'
import { confirmar } from '../utils/confirmar'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'

// material = null para dar de alta uno nuevo, o el material que se edita
export default function FormularioMaterial({ material, onCerrar }) {
  const { datos, actualizar } = useApp()
  const [nombre, setNombre] = useState(material?.nombre ?? '')
  const [categoria, setCategoria] = useState(material?.categoria ?? '')
  const [cantidad, setCantidad] = useState(String(material?.cantidad ?? 0))
  const [minimo, setMinimo] = useState(String(material?.minimo ?? 0))
  const [ubicacion, setUbicacion] = useState(material?.ubicacion ?? '')
  const [estado, setEstado] = useState(material?.estado ?? 'operativo')
  const [error, setError] = useState('')

  const guardar = () => {
    const unidades = aEntero(cantidad)
    const stockMinimo = aEntero(minimo)
    if (!nombre.trim() || !categoria.trim() || !ubicacion.trim()) {
      setError('Rellena nombre, categoría y ubicación')
      return
    }
    if (unidades === null || stockMinimo === null) {
      setError('Cantidad y mínimo deben ser números enteros')
      return
    }
    const repetido = datos.material.some(
      (m) => m.id !== material?.id && m.nombre.toLowerCase() === nombre.trim().toLowerCase()
    )
    if (repetido) {
      setError('Ya existe un material con ese nombre')
      return
    }
    const nuevo = {
      id: material?.id ?? Date.now().toString(),
      nombre: nombre.trim(),
      categoria: categoria.trim(),
      cantidad: unidades,
      minimo: stockMinimo,
      estado,
      ubicacion: ubicacion.trim(),
    }
    actualizar('material', (lista) =>
      material ? lista.map((m) => (m.id === material.id ? nuevo : m)) : [...lista, nuevo]
    )
    onCerrar()
  }

  const eliminar = () => {
    if (datos.prestamos.some((p) => p.materialId === material.id && !p.devuelto)) {
      setError('No se puede dar de baja: tiene préstamos sin devolver')
      return
    }
    confirmar('Dar de baja', '¿Seguro que quieres eliminar este material?', () => {
      actualizar('material', (lista) => lista.filter((m) => m.id !== material.id))
      actualizar('necesidades', (lista) => lista.filter((n) => n.materialId !== material.id))
      onCerrar()
    }, 'Eliminar')
  }

  return (
    <Modal animationType="slide" transparent onRequestClose={onCerrar}>
      <View style={styles.fondo}>
        <ScrollView style={styles.hoja} contentContainerStyle={styles.contenido}>
          <Text style={estilos.titulo}>{material ? 'Editar material' : 'Nuevo material'}</Text>

          <Text style={estilos.suave}>Nombre</Text>
          <TextInput style={estilos.input} value={nombre} onChangeText={setNombre} />

          <Text style={estilos.suave}>Categoría</Text>
          <TextInput style={estilos.input} value={categoria} onChangeText={setCategoria} placeholder="Componentes, Instrumentos..." />

          <Text style={estilos.suave}>Cantidad en stock</Text>
          <TextInput style={estilos.input} value={cantidad} onChangeText={setCantidad} keyboardType="numeric" />

          <Text style={estilos.suave}>Stock mínimo (por debajo se avisa)</Text>
          <TextInput style={estilos.input} value={minimo} onChangeText={setMinimo} keyboardType="numeric" />

          <Text style={estilos.suave}>Ubicación</Text>
          <TextInput style={estilos.input} value={ubicacion} onChangeText={setUbicacion} />

          <Text style={estilos.suave}>Estado</Text>
          <Opciones opciones={['operativo', 'defectuoso']} valor={estado} onCambiar={setEstado} />

          {error ? <Text style={estilos.error}>{error}</Text> : null}

          <Pressable style={estilos.boton} onPress={guardar}>
            <Text style={estilos.botonTexto}>Guardar</Text>
          </Pressable>
          {material ? (
            <Pressable style={estilos.botonPeligro} onPress={eliminar}>
              <Text style={estilos.botonPeligroTexto}>Dar de baja</Text>
            </Pressable>
          ) : null}
          <Pressable style={estilos.botonSecundario} onPress={onCerrar}>
            <Text style={estilos.botonSecundarioTexto}>Cancelar</Text>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  hoja: {
    backgroundColor: colores.fondo,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '90%',
  },
  contenido: { padding: 16, gap: 8 },
})
