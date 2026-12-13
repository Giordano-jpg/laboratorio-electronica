import { useState } from 'react'
import { Switch, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { aEntero } from '../utils/inventario'
import { confirmar } from '../utils/confirmar'
import { estilos } from '../estilos'
import HojaModal from './HojaModal'
import Pulsable from './Pulsable'
import Campo, { AvisoErrores } from './Campo'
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
  // Un aviso por campo (nombre, categoria, cantidad, minimo, ubicacion) y otro general para la baja
  const [errores, setErrores] = useState({})
  const [errorBaja, setErrorBaja] = useState('')

  // Al escribir en un campo se quita su aviso
  const cambiar = (campo, setValor) => (texto) => {
    setValor(texto)
    setErrores((e) => ({ ...e, [campo]: undefined }))
  }

  const guardar = () => {
    const unidades = aEntero(cantidad)
    const stockMinimo = aEntero(minimo)
    const repetido = datos.material.some(
      (m) => m.id !== material?.id && m.nombre.toLowerCase() === nombre.trim().toLowerCase()
    )
    const nuevosErrores = {}
    if (!nombre.trim()) nuevosErrores.nombre = 'Escribe el nombre del material.'
    else if (repetido) nuevosErrores.nombre = 'Ya existe un material con ese nombre.'
    if (!categoria.trim()) nuevosErrores.categoria = 'Escribe la categoría, por ejemplo Componentes.'
    if (unidades === null) nuevosErrores.cantidad = 'Escribe un número entero, sin decimales (0 o más).'
    if (stockMinimo === null) nuevosErrores.minimo = 'Escribe un número entero, sin decimales (0 o más).'
    if (!ubicacion.trim()) nuevosErrores.ubicacion = 'Escribe dónde se guarda, por ejemplo Armario A.'
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores)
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
      setErrorBaja('No se puede dar de baja: tiene préstamos sin devolver o pedidos sin entregar. Ciérralos primero en Préstamos.')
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

      <Campo etiqueta="Nombre" error={errores.nombre}>
        <TextInput
          style={[estilos.input, errores.nombre && estilos.inputError]}
          value={nombre}
          onChangeText={cambiar('nombre', setNombre)}
        />
      </Campo>

      <Campo etiqueta="Categoría" error={errores.categoria}>
        <TextInput
          style={[estilos.input, errores.categoria && estilos.inputError]}
          value={categoria}
          onChangeText={cambiar('categoria', setCategoria)}
          placeholder="Componentes, Instrumentos..."
        />
      </Campo>

      <Campo etiqueta="Cantidad en stock" error={errores.cantidad}>
        <TextInput
          style={[estilos.input, errores.cantidad && estilos.inputError]}
          value={cantidad}
          onChangeText={cambiar('cantidad', setCantidad)}
          keyboardType="numeric"
        />
      </Campo>

      <Campo etiqueta="Stock mínimo (por debajo se avisa)" error={errores.minimo}>
        <TextInput
          style={[estilos.input, errores.minimo && estilos.inputError]}
          value={minimo}
          onChangeText={cambiar('minimo', setMinimo)}
          keyboardType="numeric"
        />
      </Campo>

      <Campo etiqueta="Ubicación" error={errores.ubicacion}>
        <TextInput
          style={[estilos.input, errores.ubicacion && estilos.inputError]}
          value={ubicacion}
          onChangeText={cambiar('ubicacion', setUbicacion)}
        />
      </Campo>

      <View style={styles.interruptor}>
        <Text style={estilos.texto}>Marcar como defectuoso</Text>
        <Switch
          value={estado === 'defectuoso'}
          onValueChange={(activo) => setEstado(activo ? 'defectuoso' : 'operativo')}
        />
      </View>

      <AvisoErrores errores={errores} general={errorBaja} />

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
