import { Text, View, useWindowDimensions, StyleSheet } from 'react-native'
import { colores } from '../estilos'
import Pulsable from './Pulsable'

// Colores de cada estado: borde, fondo suave y silla
export const ESTADOS = {
  libre: { color: '#2e7d32', fondo: '#e8f5e9' },
  ocupado: { color: colores.primario, fondo: '#e3edfb' },
  reservado: { color: colores.aviso, fondo: '#fff3e0' },
  averiado: { color: colores.peligro, fondo: '#fdecea' },
}

const PUESTOS_POR_MESA = 3
const PARED = '#455a64'

// Agrupa los puestos en bancadas de 3
function enMesas(lista) {
  const mesas = []
  for (let i = 0; i < lista.length; i += PUESTOS_POR_MESA) mesas.push(lista.slice(i, i + PUESTOS_POR_MESA))
  return mesas
}

// Plano del aula dibujado con View y Flexbox.
// estados: [{ puesto, estado, detalle }]; ubicaciones: armarios y estanterías del inventario
export default function PlanoLaboratorio({ estados, ubicaciones, onPulsar }) {
  const { width } = useWindowDimensions()
  // En pantallas anchas (tablet o navegador) los puestos son más altos
  const alto = width > 600 ? 96 : 76

  return (
    <View style={styles.contenedor}>
      <View style={styles.sala}>
        {/* Ventanas en la pared izquierda */}
        <View style={[styles.ventana, { top: 90 }]} />
        <View style={[styles.ventana, { top: 210 }]} />

        {/* Frente del aula */}
        <View style={styles.pizarra} />
        <Text style={styles.rotulo}>Pizarra</Text>
        <View style={styles.mesaProfesor}>
          <Text style={styles.textoMueble}>Mesa del profesor</Text>
        </View>

        {/* Bancadas de trabajo: cada puesto sobre la mesa y su silla detrás */}
        {enMesas(estados).map((mesa, i) => (
          <View key={i} style={styles.bloqueMesa}>
            <Text style={styles.rotulo}>Bancada {i + 1}</Text>
            <View style={styles.bancada}>
              {mesa.map(({ puesto, estado, detalle }) => (
                <Pulsable
                  key={puesto.id}
                  onPress={() => onPulsar(puesto)}
                  style={[
                    styles.puesto,
                    { minHeight: alto, borderColor: ESTADOS[estado].color, backgroundColor: ESTADOS[estado].fondo },
                  ]}
                >
                  <Text style={styles.nombre}>{puesto.nombre}</Text>
                  <Text style={[styles.estado, { color: ESTADOS[estado].color }]}>{estado}</Text>
                  {detalle ? (
                    <Text style={styles.detalle} numberOfLines={1}>
                      {detalle}
                    </Text>
                  ) : null}
                </Pulsable>
              ))}
            </View>
            <View style={styles.filaSillas}>
              {mesa.map(({ puesto, estado }) => (
                <View key={puesto.id} style={styles.hueco}>
                  <View style={[styles.silla, { backgroundColor: ESTADOS[estado].color }]} />
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Armarios y estanterías donde se guarda el material del inventario */}
        <View style={styles.almacen}>
          {ubicaciones.map((u) => (
            <View key={u} style={styles.armario}>
              <Text style={styles.textoMueble} numberOfLines={1}>
                {u}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Pared inferior con el hueco de la puerta */}
      <View style={styles.paredInferior}>
        <View style={styles.tramoPared} />
        <View style={styles.puerta}>
          <Text style={styles.rotulo}>Entrada</Text>
        </View>
        <View style={styles.tramoCorto} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: { width: '100%', maxWidth: 720, alignSelf: 'center', marginTop: 8 },
  sala: {
    backgroundColor: '#fafafa',
    borderWidth: 4,
    borderBottomWidth: 0,
    borderColor: PARED,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    padding: 14,
    paddingLeft: 18,
    gap: 14,
  },
  ventana: { position: 'absolute', left: -4, width: 4, height: 70, backgroundColor: '#90caf9' },
  pizarra: { alignSelf: 'center', width: '70%', height: 8, borderRadius: 2, backgroundColor: '#263238' },
  rotulo: { color: colores.suave, fontSize: 12, textAlign: 'center' },
  mesaProfesor: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 6,
    backgroundColor: '#d7ccc8',
    borderWidth: 1,
    borderColor: '#a1887f',
  },
  textoMueble: { color: '#4e342e', fontSize: 12, fontWeight: '600' },
  bloqueMesa: { gap: 4 },
  bancada: {
    flexDirection: 'row',
    gap: 6,
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#cfd8dc',
    borderWidth: 1,
    borderColor: '#90a4ae',
  },
  puesto: { flex: 1, borderWidth: 2, borderRadius: 6, padding: 6, justifyContent: 'center' },
  nombre: { color: colores.texto, fontWeight: '700', fontSize: 13 },
  estado: { fontWeight: '600', fontSize: 13, textTransform: 'capitalize' },
  detalle: { color: colores.suave, fontSize: 11 },
  filaSillas: { flexDirection: 'row', paddingHorizontal: 6, gap: 6 },
  hueco: { flex: 1, alignItems: 'center' },
  silla: { width: 22, height: 14, borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomLeftRadius: 11, borderBottomRightRadius: 11 },
  almacen: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  armario: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
    backgroundColor: '#efebe9',
    borderWidth: 1,
    borderColor: '#a1887f',
  },
  paredInferior: { flexDirection: 'row', alignItems: 'flex-start' },
  tramoPared: { flex: 1, height: 4, backgroundColor: PARED, borderBottomLeftRadius: 4 },
  puerta: { width: 80, borderTopWidth: 1, borderStyle: 'dashed', borderColor: PARED, paddingTop: 2 },
  tramoCorto: { width: 24, height: 4, backgroundColor: PARED, borderBottomRightRadius: 4 },
})
