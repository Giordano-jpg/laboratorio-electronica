import { useState } from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { HORA_APERTURA } from '../data/datosIniciales'
import { hoy, laborableDesde } from '../utils/fechas'
import { estadoPuesto, turnoEn } from '../utils/puestos'
import { estilos } from '../estilos'
import { nuevoId } from '../utils/id'
import Pulsable from './Pulsable'
import SelectorFecha from './SelectorFecha'
import DetallePuesto from './DetallePuesto'
import PlanoLaboratorio, { ESTADOS } from './PlanoLaboratorio'

// Mapa del laboratorio: el estado de cada puesto depende de la fecha y la hora elegidas
export default function MapaPuestos() {
  const { rol, datos, actualizar } = useApp()
  const [fecha, setFecha] = useState(laborableDesde(hoy()))
  const [hora, setHora] = useState(HORA_APERTURA)
  const [seleccionado, setSeleccionado] = useState(null)

  const turno = turnoEn(datos, fecha, hora)
  const estados = datos.puestos.map((p) => ({ puesto: p, ...estadoPuesto(datos, p, fecha, hora) }))
  const recuento = (estado) => estados.filter((e) => e.estado === estado).length
  // Puestos libres durante una clase: el administrador puede asignarlos todos a ella de una vez
  const libresEnClase = turno ? estados.filter((e) => e.estado === 'libre') : []
  const asignarTodos = () => {
    const nuevas = libresEnClase.map((e) => ({ id: nuevoId(), puestoId: e.puesto.id, tipo: 'turno', refId: turno.id }))
    actualizar('asignaciones', (lista) => [...lista, ...nuevas])
  }
  // Ubicaciones del inventario (armarios y estanterías), sin repetir
  const ubicaciones = [...new Set(datos.material.map((m) => m.ubicacion))]

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.suave}>Fecha y hora</Text>
        <SelectorFecha
          fecha={fecha}
          hora={hora}
          onCambiar={(nuevaFecha, nuevaHora) => {
            setFecha(nuevaFecha)
            setHora(nuevaHora)
          }}
        />

        <View style={[estilos.tarjeta, styles.resumen]}>
          <Text style={estilos.texto}>
            {turno
              ? `Clase: ${turno.asignatura} (${turno.profesor}, grupo ${turno.grupo})`
              : 'Acceso libre: no hay clase a esta hora'}
          </Text>
          <View style={styles.leyenda}>
            {Object.keys(ESTADOS).map((estado) => (
              <View key={estado} style={styles.itemLeyenda}>
                <View style={[styles.muestra, { backgroundColor: ESTADOS[estado].color }]} />
                <Text style={[estilos.texto, styles.capital]}>
                  {estado} ({recuento(estado)})
                </Text>
              </View>
            ))}
          </View>
          {rol === 'admin' && libresEnClase.length > 0 && (
            <Pulsable style={estilos.boton} onPress={asignarTodos}>
              <Text style={estilos.botonTexto}>Asignar los puestos libres a esta clase</Text>
            </Pulsable>
          )}
        </View>

        <PlanoLaboratorio estados={estados} ubicaciones={ubicaciones} onPulsar={setSeleccionado} />

        <Text style={estilos.suave}>Pulsa un puesto para ver su detalle, asignarlo o notificar una incidencia.</Text>
      </ScrollView>

      {seleccionado && (
        <DetallePuesto puesto={seleccionado} fecha={fecha} hora={hora} onCerrar={() => setSeleccionado(null)} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  resumen: { gap: 8 },
  leyenda: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  itemLeyenda: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  muestra: { width: 12, height: 12, borderRadius: 3 },
  capital: { textTransform: 'capitalize' },
})
