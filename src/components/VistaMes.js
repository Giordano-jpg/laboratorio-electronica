import { Text, View, StyleSheet } from 'react-native'
import { diaDelMes, esFinDeSemana, hoy, INICIALES_DIAS, mismoMes, semanasDelMes } from '../utils/fechas'
import { colores, estilos } from '../estilos'
import Pulsable from './Pulsable'

// Vista de mes: cada día con una rayita de color por cada cosa que tiene (marcas(dia) da los colores).
// Al pulsar un día se abre ese día; sábado y domingo no se pueden pulsar porque el laboratorio cierra.
export default function VistaMes({ fecha, marcas, onAbrirDia }) {
  const hoyTexto = hoy()

  return (
    <View style={[estilos.tarjeta, styles.caja]}>
      <View style={styles.fila}>
        {INICIALES_DIAS.map((inicial) => (
          <Text key={inicial} style={styles.inicial}>
            {inicial}
          </Text>
        ))}
      </View>
      {semanasDelMes(fecha).map((semana) => (
        <View key={semana[0]} style={styles.fila}>
          {semana.map((dia) => {
            const finde = esFinDeSemana(dia)
            const esHoy = dia === hoyTexto
            const marcasDia = finde ? [] : marcas(dia)
            return (
              <Pulsable key={dia} disabled={finde} onPress={() => onAbrirDia(dia)} style={styles.celda}>
                <View style={[styles.numero, esHoy && styles.numeroHoy]}>
                  <Text
                    style={[
                      estilos.texto,
                      finde && styles.finde,
                      !mismoMes(dia, fecha) && styles.otroMes,
                      esHoy && styles.textoHoy,
                    ]}
                  >
                    {diaDelMes(dia)}
                  </Text>
                </View>
                {marcasDia.slice(0, 3).map((color, i) => (
                  <View key={i} style={[styles.raya, { backgroundColor: color }]} />
                ))}
                {marcasDia.length > 3 && <Text style={styles.mas}>+{marcasDia.length - 3}</Text>}
              </Pulsable>
            )
          })}
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  caja: { paddingHorizontal: 4 },
  fila: { flexDirection: 'row' },
  inicial: { flex: 1, textAlign: 'center', color: colores.suave, fontSize: 12, fontWeight: '600', paddingBottom: 4 },
  celda: {
    flex: 1,
    minHeight: 62,
    alignItems: 'center',
    gap: 3,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: colores.borde,
  },
  numero: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  numeroHoy: { backgroundColor: colores.primario },
  textoHoy: { color: '#fff', fontWeight: 'bold' },
  finde: { color: colores.borde },
  otroMes: { opacity: 0.35 },
  raya: { width: '75%', height: 4, borderRadius: 2 },
  mas: { fontSize: 9, color: colores.suave },
})
