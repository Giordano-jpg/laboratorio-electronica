import { useState } from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { DIAS, FRANJAS } from '../data/datosIniciales'
import { estadoPuesto, turnoEn } from '../utils/puestos'
import { estilos } from '../estilos'
import Opciones from './Opciones'
import DetallePuesto from './DetallePuesto'
import PlanoLaboratorio, { ESTADOS } from './PlanoLaboratorio'

// Mapa del laboratorio: el estado de cada puesto depende del día y la franja elegidos
export default function MapaPuestos() {
  const { datos } = useApp()
  const [dia, setDia] = useState(DIAS[0])
  const [franja, setFranja] = useState(FRANJAS[0])
  const [seleccionado, setSeleccionado] = useState(null)

  const turno = turnoEn(datos, dia, franja)
  const estados = datos.puestos.map((p) => ({ puesto: p, ...estadoPuesto(datos, p, dia, franja) }))
  const recuento = (estado) => estados.filter((e) => e.estado === estado).length
  // Ubicaciones del inventario (armarios y estanterías), sin repetir
  const ubicaciones = [...new Set(datos.material.map((m) => m.ubicacion))]

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.suave}>Día</Text>
        <Opciones opciones={DIAS} valor={dia} onCambiar={setDia} />
        <Text style={estilos.suave}>Franja horaria</Text>
        <Opciones opciones={FRANJAS} valor={franja} onCambiar={setFranja} />

        <View style={[estilos.tarjeta, styles.resumen]}>
          <Text style={estilos.texto}>
            {turno
              ? `Clase: ${turno.asignatura} (${turno.profesor}, grupo ${turno.grupo})`
              : 'Acceso libre: no hay clase en esta franja'}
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
        </View>

        <PlanoLaboratorio estados={estados} ubicaciones={ubicaciones} onPulsar={setSeleccionado} />

        <Text style={estilos.suave}>Pulsa un puesto para ver su detalle, asignarlo o notificar una incidencia.</Text>
      </ScrollView>

      {seleccionado && (
        <DetallePuesto puesto={seleccionado} dia={dia} franja={franja} onCerrar={() => setSeleccionado(null)} />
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
