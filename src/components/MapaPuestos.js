import { useState } from 'react'
import { Pressable, ScrollView, Text, View, useWindowDimensions, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { DIAS, FRANJAS } from '../data/datosIniciales'
import { estadoPuesto, turnoEn } from '../utils/puestos'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'
import DetallePuesto from './DetallePuesto'

const COLOR_ESTADO = {
  libre: '#2e7d32',
  ocupado: colores.primario,
  reservado: colores.aviso,
  averiado: colores.peligro,
}

// Mapa de puestos: su estado depende de la franja que se elija
export default function MapaPuestos() {
  const { datos } = useApp()
  const { width } = useWindowDimensions()
  const [dia, setDia] = useState(DIAS[0])
  const [franja, setFranja] = useState(FRANJAS[0])
  const [seleccionado, setSeleccionado] = useState(null)

  const turno = turnoEn(datos, dia, franja)
  // En pantallas anchas caben tres columnas
  const ancho = width > 600 ? '32%' : '48%'

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.suave}>Día</Text>
        <Opciones opciones={DIAS} valor={dia} onCambiar={setDia} />
        <Text style={estilos.suave}>Franja horaria</Text>
        <Opciones opciones={FRANJAS} valor={franja} onCambiar={setFranja} />

        <Text style={estilos.texto}>
          {turno
            ? `Clase: ${turno.asignatura} (${turno.profesor}, grupo ${turno.grupo})`
            : 'Acceso libre: no hay clase en esta franja'}
        </Text>

        <View style={styles.rejilla}>
          {datos.puestos.map((puesto) => {
            const actual = estadoPuesto(datos, puesto, dia, franja)
            return (
              <Pressable
                key={puesto.id}
                style={[
                  estilos.tarjeta,
                  styles.puesto,
                  { width: ancho, borderLeftColor: COLOR_ESTADO[actual.estado] },
                ]}
                onPress={() => setSeleccionado(puesto)}
              >
                <Text style={styles.nombre}>{puesto.nombre}</Text>
                <Text style={{ color: COLOR_ESTADO[actual.estado], fontWeight: '600' }}>{actual.estado}</Text>
                {actual.detalle ? <Text style={estilos.suave}>{actual.detalle}</Text> : null}
              </Pressable>
            )
          })}
        </View>
      </ScrollView>

      {seleccionado && (
        <DetallePuesto
          puesto={seleccionado}
          dia={dia}
          franja={franja}
          onCerrar={() => setSeleccionado(null)}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  rejilla: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, marginTop: 8 },
  puesto: { borderLeftWidth: 5 },
  nombre: { color: colores.texto, fontWeight: '600', fontSize: 16 },
})
