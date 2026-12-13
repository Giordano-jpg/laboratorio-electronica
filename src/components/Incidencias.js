import { FlatList, Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { SIGUIENTE_ESTADO_PARTE } from '../utils/puestos'
import { confirmar } from '../utils/confirmar'
import { colores, estilos } from '../estilos'
import Pulsable from './Pulsable'
import { nuevoId } from '../utils/id'

const ACCION_PARTE = { abierto: 'Iniciar reparación', 'en reparación': 'Marcar como resuelto' }

export default function Incidencias() {
  const { rol, datos, actualizar } = useApp()
  const esAdmin = rol === 'admin'

  const nombrePuesto = (id) => datos.puestos.find((p) => p.id === id)?.nombre ?? 'Puesto eliminado'
  const parteDe = (incidencia) => datos.partes.find((p) => p.incidenciaId === incidencia.id)

  const abrirParte = (incidencia) => {
    const parte = {
      id: nuevoId(),
      incidenciaId: incidencia.id,
      puestoId: incidencia.puestoId,
      fecha: new Date().toLocaleDateString('es-ES'),
      estado: 'abierto',
    }
    actualizar('partes', (lista) => [...lista, parte])
  }

  const avanzarParte = (parte) => {
    actualizar('partes', (lista) =>
      lista.map((p) => (p.id === parte.id ? { ...p, estado: SIGUIENTE_ESTADO_PARTE[p.estado] } : p))
    )
  }

  // Borra la incidencia y su parte, si lo tiene (si el puesto estaba averiado, vuelve a estar disponible)
  const eliminar = (incidencia) => {
    confirmar('Eliminar incidencia', 'Se borrarán la incidencia y su parte de reparación.', () => {
      actualizar('incidencias', (lista) => lista.filter((i) => i.id !== incidencia.id))
      actualizar('partes', (lista) => lista.filter((p) => p.incidenciaId !== incidencia.id))
    }, 'Eliminar')
  }

  // Las más recientes primero
  const ordenadas = [...datos.incidencias].reverse()

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={ordenadas}
        keyExtractor={(i) => i.id}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          <Text style={estilos.suave}>
            Las incidencias se notifican desde el mapa, pulsando un puesto. El administrador abre el parte de
            reparación y el puesto queda averiado hasta que se resuelve. También puede eliminarlas.
          </Text>
        }
        ListEmptyComponent={<Text style={estilos.suave}>No hay incidencias.</Text>}
        renderItem={({ item: incidencia }) => {
          const parte = parteDe(incidencia)
          return (
            <View style={estilos.tarjeta}>
              <Text style={styles.nombre}>{nombrePuesto(incidencia.puestoId)}</Text>
              <Text style={estilos.texto}>{incidencia.descripcion}</Text>
              <Text style={estilos.suave}>
                {incidencia.autor} · {incidencia.fecha}
              </Text>
              <Text style={parte && parte.estado !== 'resuelto' ? styles.pendiente : estilos.suave}>
                {parte ? `Parte: ${parte.estado}` : 'Sin parte de reparación'}
              </Text>
              {esAdmin && !parte && (
                <Pulsable style={estilos.boton} onPress={() => abrirParte(incidencia)}>
                  <Text style={estilos.botonTexto}>Abrir parte de reparación</Text>
                </Pulsable>
              )}
              {esAdmin && parte && parte.estado !== 'resuelto' && (
                <Pulsable style={estilos.boton} onPress={() => avanzarParte(parte)}>
                  <Text style={estilos.botonTexto}>{ACCION_PARTE[parte.estado]}</Text>
                </Pulsable>
              )}
              {esAdmin && (
                <Pulsable style={[estilos.botonPeligro, styles.eliminar]} onPress={() => eliminar(incidencia)}>
                  <Text style={estilos.botonPeligroTexto}>Eliminar incidencia</Text>
                </Pulsable>
              )}
            </View>
          )
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  nombre: { color: colores.texto, fontWeight: '600', fontSize: 16 },
  pendiente: { color: colores.aviso, fontWeight: '600' },
  eliminar: { marginTop: 6 },
})
