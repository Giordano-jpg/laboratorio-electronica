import { useState } from 'react'
import { Text, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { USUARIOS } from '../data/datosIniciales'
import { estilos } from '../estilos'
import HojaModal from './HojaModal'
import Opciones from './Opciones'
import Pulsable from './Pulsable'

const GRUPOS = [
  { titulo: 'Administración', rol: 'admin' },
  { titulo: 'Profesorado', rol: 'profesor' },
  { titulo: 'Alumnado', rol: 'alumno' },
]

// Botón de la cabecera: muestra quién está usando la app y, al pulsarlo, deja elegir otro usuario
export default function SelectorUsuario() {
  const { usuario, cambiarUsuario } = useApp()
  const [abierto, setAbierto] = useState(false)

  const elegir = (nombre) => {
    cambiarUsuario(USUARIOS.find((u) => u.nombre === nombre).id)
    setAbierto(false)
  }

  return (
    <>
      <Pulsable onPress={() => setAbierto(true)} style={styles.boton} hitSlop={8}>
        <Text style={styles.texto}>
          {usuario.nombre.split(' ')[0]} · {usuario.cargo}
        </Text>
      </Pulsable>

      {abierto && (
        <HojaModal onCerrar={() => setAbierto(false)}>
          <Text style={estilos.titulo}>Cambiar de usuario</Text>
          {GRUPOS.map((grupo) => (
            <Grupo key={grupo.rol} titulo={grupo.titulo}>
              <Opciones
                opciones={USUARIOS.filter((u) => u.rol === grupo.rol).map((u) => u.nombre)}
                valor={usuario.nombre}
                onCambiar={elegir}
              />
            </Grupo>
          ))}
          <Pulsable style={[estilos.botonSecundario, styles.cerrar]} onPress={() => setAbierto(false)}>
            <Text style={estilos.botonSecundarioTexto}>Cerrar</Text>
          </Pulsable>
        </HojaModal>
      )}
    </>
  )
}

// Un grupo de usuarios con su título
function Grupo({ titulo, children }) {
  return (
    <>
      <Text style={[estilos.suave, styles.grupo]}>{titulo}</Text>
      {children}
    </>
  )
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#e6f0ff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginRight: 12,
  },
  texto: { color: '#0b5ed7', fontWeight: '600' },
  grupo: { marginTop: 4 },
  cerrar: { marginTop: 8 },
})
