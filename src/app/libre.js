import { FlatList, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { AFORO_MAXIMO, DIAS } from '../data/datosIniciales'
import { franjasLibres, plazasOcupadas, reservaDe } from '../utils/reservas'
import { colores, estilos } from '../estilos'
import Pulsable from '../components/Pulsable'
import { nuevoId } from '../utils/id'

export default function AccesoLibre() {
  const { rol, usuario, setUsuario, datos, actualizar } = useApp()

  const esAlumno = rol === 'alumno'
  const nombre = usuario.trim()

  const reservar = (dia, franja) => {
    // El aforo se comprueba aquí además de desactivar el botón
    if (plazasOcupadas(datos.reservas, dia, franja) >= AFORO_MAXIMO) return
    const nueva = { id: nuevoId(), dia, franja, alumno: nombre }
    actualizar('reservas', (reservas) => [...reservas, nueva])
  }

  // Nombre del puesto que el administrador ha asignado a una reserva (si lo hay)
  const puestoDe = (reserva) => {
    const asignacion = datos.asignaciones.find((a) => a.tipo === 'reserva' && a.refId === reserva.id)
    return datos.puestos.find((p) => p.id === asignacion?.puestoId)?.nombre
  }

  const cancelar = (reserva) => {
    actualizar('reservas', (reservas) => reservas.filter((r) => r.id !== reserva.id))
    actualizar('asignaciones', (lista) => lista.filter((a) => a.refId !== reserva.id))
  }

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={DIAS}
        keyExtractor={(dia) => dia}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          <View style={styles.cabecera}>
            <Text style={estilos.suave}>
              Franjas sin clase. Aforo máximo: {AFORO_MAXIMO} plazas por franja.
            </Text>
            {esAlumno ? (
              <>
                <Text style={estilos.suave}>Tu nombre</Text>
                <TextInput style={estilos.input} value={usuario} onChangeText={setUsuario} />
              </>
            ) : (
              <Text style={estilos.suave}>Solo los alumnos pueden reservar plaza.</Text>
            )}
          </View>
        }
        renderItem={({ item: dia }) => {
          const libres = franjasLibres(datos.turnos, dia)
          return (
            <View style={styles.dia}>
              <Text style={estilos.titulo}>{dia}</Text>
              {libres.length === 0 ? (
                <Text style={estilos.suave}>Sin franjas libres</Text>
              ) : (
                libres.map((franja) => {
                  const ocupadas = plazasOcupadas(datos.reservas, dia, franja)
                  const mia = reservaDe(datos.reservas, dia, franja, nombre)
                  const completo = ocupadas >= AFORO_MAXIMO
                  return (
                    <View key={franja} style={[estilos.tarjeta, styles.fila]}>
                      <View>
                        <Text style={styles.franja}>{franja}</Text>
                        <Text style={completo ? estilos.error : estilos.suave}>
                          {completo ? 'Completo' : `${ocupadas}/${AFORO_MAXIMO} plazas ocupadas`}
                        </Text>
                        {mia && puestoDe(mia) && <Text style={estilos.texto}>Puesto asignado: {puestoDe(mia)}</Text>}
                      </View>
                      {esAlumno &&
                        (mia ? (
                          <Pulsable style={styles.cancelar} onPress={() => cancelar(mia)}>
                            <Text style={estilos.botonPeligroTexto}>Cancelar</Text>
                          </Pulsable>
                        ) : (
                          <Pulsable
                            style={[styles.reservar, (completo || !nombre) && styles.desactivado]}
                            disabled={completo || !nombre}
                            onPress={() => reservar(dia, franja)}
                          >
                            <Text style={estilos.botonTexto}>Reservar</Text>
                          </Pulsable>
                        ))}
                    </View>
                  )
                })
              )}
            </View>
          )
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  cabecera: { gap: 6 },
  dia: { marginTop: 12, gap: 6 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  franja: { color: colores.primario, fontWeight: '600' },
  reservar: { backgroundColor: colores.primario, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  cancelar: { borderWidth: 1, borderColor: colores.peligro, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  desactivado: { opacity: 0.4 },
})
