import { useState } from 'react'
import { View } from 'react-native'
import Opciones from '../components/Opciones'
import MapaPuestos from '../components/MapaPuestos'
import Incidencias from '../components/Incidencias'
import { estilos } from '../estilos'

const SECCIONES = ['Mapa', 'Incidencias y partes']

export default function Puestos() {
  const [seccion, setSeccion] = useState(SECCIONES[0])

  return (
    <View style={estilos.pantalla}>
      <View style={{ padding: 16, paddingBottom: 0 }}>
        <Opciones opciones={SECCIONES} valor={seccion} onCambiar={setSeccion} />
      </View>
      {seccion === 'Mapa' && <MapaPuestos />}
      {seccion === 'Incidencias y partes' && <Incidencias />}
    </View>
  )
}
