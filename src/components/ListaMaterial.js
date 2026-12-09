import { useState } from 'react'
import { FlatList, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { stockBajo } from '../utils/inventario'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'
import FormularioMaterial from './FormularioMaterial'
import Pulsable from './Pulsable'

const TODAS = 'Todas'
const FILTROS = ['Todos', 'Stock bajo', 'Defectuosos']

export default function ListaMaterial() {
  const { rol, datos } = useApp()
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState(TODAS)
  const [filtro, setFiltro] = useState(FILTROS[0])
  const [formularioAbierto, setFormularioAbierto] = useState(false)
  const [seleccionado, setSeleccionado] = useState(null)

  const esAdmin = rol === 'admin'

  const abrirFormulario = (material) => {
    setSeleccionado(material)
    setFormularioAbierto(true)
  }

  const categorias = [TODAS, ...new Set(datos.material.map((m) => m.categoria))]
  const categoriaActiva = categorias.includes(categoria) ? categoria : TODAS
  const numBajos = datos.material.filter(stockBajo).length

  const visibles = datos.material.filter(
    (m) =>
      m.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()) &&
      (categoriaActiva === TODAS || m.categoria === categoriaActiva) &&
      (filtro === 'Todos' ||
        (filtro === 'Stock bajo' && stockBajo(m)) ||
        (filtro === 'Defectuosos' && m.estado === 'defectuoso'))
  )

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={visibles}
        keyExtractor={(m) => m.id}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          <View style={styles.cabecera}>
            {numBajos > 0 && (
              <View style={styles.banner}>
                <Text style={styles.aviso}>
                  Atención: {numBajos} {numBajos === 1 ? 'elemento' : 'elementos'} con stock bajo
                </Text>
              </View>
            )}
            <TextInput
              style={estilos.input}
              value={busqueda}
              onChangeText={setBusqueda}
              placeholder="Buscar por nombre..."
            />
            <Opciones opciones={categorias} valor={categoriaActiva} onCambiar={setCategoria} />
            <Opciones opciones={FILTROS} valor={filtro} onCambiar={setFiltro} />
            {esAdmin ? (
              <>
                <Pulsable style={estilos.boton} onPress={() => abrirFormulario(null)}>
                  <Text style={estilos.botonTexto}>+ Nuevo material</Text>
                </Pulsable>
                <Text style={estilos.suave}>Pulsa un material para editarlo o darlo de baja.</Text>
              </>
            ) : (
              <Text style={estilos.suave}>Solo el administrador puede modificar el inventario.</Text>
            )}
          </View>
        }
        ListEmptyComponent={<Text style={estilos.suave}>No hay material con esos filtros.</Text>}
        renderItem={({ item: m }) => (
          <Pulsable style={estilos.tarjeta} disabled={!esAdmin} onPress={() => abrirFormulario(m)}>
            <Text style={styles.nombre}>{m.nombre}</Text>
            <Text style={estilos.suave}>
              {m.categoria} · {m.ubicacion}
            </Text>
            <Text style={estilos.texto}>
              Cantidad: {m.cantidad} (mínimo {m.minimo})
            </Text>
            {stockBajo(m) && <Text style={styles.aviso}>Stock bajo</Text>}
            {m.estado === 'defectuoso' && <Text style={estilos.error}>Defectuoso</Text>}
          </Pulsable>
        )}
      />

      {formularioAbierto && (
        <FormularioMaterial material={seleccionado} onCerrar={() => setFormularioAbierto(false)} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  cabecera: { gap: 8, marginBottom: 4 },
  nombre: { color: colores.texto, fontWeight: '600', fontSize: 16 },
  aviso: { color: colores.aviso, fontWeight: '600' },
  banner: { borderWidth: 1, borderColor: colores.aviso, borderRadius: 8, padding: 10, backgroundColor: '#fff8e1' },
})
