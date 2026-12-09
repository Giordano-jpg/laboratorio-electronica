import { useState } from 'react'
import { Switch, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { aEntero } from '../utils/inventario'
import { confirmar } from '../utils/confirmar'
import { estilos } from '../estilos'
import HojaModal from './HojaModal'
import Pulsable from './Pulsable'
import { nuevoId } from '../utils/id'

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
      id: material?.id ?? nuevoId(),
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
    <HojaModal onCerrar={onCerrar}>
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

      <View style={styles.interruptor}>
        <Text style={estilos.texto}>Marcar como defectuoso</Text>
        <Switch
          value={estado === 'defectuoso'}
          onValueChange={(activo) => setEstado(activo ? 'defectuoso' : 'operativo')}
        />
      </View>

      {error ? <Text style={estilos.error}>{error}</Text> : null}

      <Pulsable style={estilos.boton} onPress={guardar}>
        <Text style={estilos.botonTexto}>Guardar</Text>
      </Pulsable>
      {material ? (
        <Pulsable style={estilos.botonPeligro} onPress={eliminar}>
          <Text style={estilos.botonPeligroTexto}>Dar de baja</Text>
        </Pulsable>
      ) : null}
      <Pulsable style={estilos.botonSecundario} onPress={onCerrar}>
        <Text style={estilos.botonSecundarioTexto}>Cancelar</Text>
      </Pulsable>
    </HojaModal>
  )
}

const styles = StyleSheet.create({
  interruptor: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
})
