import { useState } from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import FormularioTurno from '../components/FormularioTurno'
import CalendarioLaboratorio from '../components/CalendarioLaboratorio'
import { FilaHora } from '../components/VistaDia'
import { ESTADOS } from '../components/PlanoLaboratorio'
import { turnosDelDia } from '../utils/turnos'
import { hoy, laborableDesde } from '../utils/fechas'
import { HORA_APERTURA } from '../data/datosIniciales'
import { confirmar } from '../utils/confirmar'
import { colores, estilos } from '../estilos'
import Pulsable from '../components/Pulsable'

export default function Turnos() {
  const { rol, datos, restablecer } = useApp()
  const [fecha, setFecha] = useState(laborableDesde(hoy()))
  // null: cerrado; { turno } para editar; { fecha, inicio } para crear uno nuevo
  const [formulario, setFormulario] = useState(null)

  const esAdmin = rol === 'admin'
  const nuevoTurno = (dia, hora) => setFormulario({ fecha: dia, inicio: hora })

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        {esAdmin ? (
          <View style={styles.cabecera}>
            <Pulsable style={estilos.boton} onPress={() => nuevoTurno(laborableDesde(fecha), HORA_APERTURA)}>
              <Text style={estilos.botonTexto}>+ Nuevo turno</Text>
            </Pulsable>
            <Text style={estilos.suave}>Pulsa una hora libre para crear un turno, o un turno para editarlo o eliminarlo.</Text>
          </View>
        ) : (
          <Text style={estilos.suave}>Solo el administrador puede crear o editar turnos.</Text>
        )}

        <CalendarioLaboratorio
          fecha={fecha}
          onCambiarFecha={setFecha}
          marcas={(dia) => turnosDelDia(datos.turnos, dia).map(() => ESTADOS.ocupado.color)}
          celda={(dia, hora) => ({ onPress: esAdmin ? () => nuevoTurno(dia, hora) : undefined })}
          fila={(dia, hora) =>
            esAdmin ? (
              <FilaHora onPress={() => nuevoTurno(dia, hora)}>
                <Text style={styles.crear}>+ Turno</Text>
              </FilaHora>
            ) : (
              <FilaHora>
                <Text style={estilos.suave}>Sin clase</Text>
              </FilaHora>
            )
          }
          onAbrirTurno={esAdmin ? (turno) => setFormulario({ turno }) : undefined}
        />

        {esAdmin && (
          <Pulsable
            style={[estilos.botonSecundario, styles.restablecer]}
            onPress={() =>
              confirmar(
                'Restablecer datos',
                'Se borrarán todos los cambios y se cargarán los datos de ejemplo.',
                restablecer,
                'Restablecer'
              )
            }
          >
            <Text style={estilos.botonSecundarioTexto}>Restablecer datos de ejemplo</Text>
          </Pulsable>
        )}
      </ScrollView>

      {formulario && (
        <FormularioTurno
          turno={formulario.turno}
          fechaInicial={formulario.fecha}
          inicioInicial={formulario.inicio}
          onCerrar={() => setFormulario(null)}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  cabecera: { gap: 8 },
  restablecer: { marginTop: 24 },
  crear: { color: colores.primario, fontWeight: '600' },
})
