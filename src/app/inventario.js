import { useState } from 'react'
import { View } from 'react-native'
import Opciones from '../components/Opciones'
import ListaMaterial from '../components/ListaMaterial'
import Prestamos from '../components/Prestamos'
import Necesidades from '../components/Necesidades'
import { estilos } from '../estilos'

const SECCIONES = ['Material', 'Préstamos', 'Por asignatura']

export default function Inventario() {
  const [seccion, setSeccion] = useState(SECCIONES[0])

  return (
    <View style={estilos.pantalla}>
      <View style={{ padding: 16, paddingBottom: 0 }}>
        <Opciones opciones={SECCIONES} valor={seccion} onCambiar={setSeccion} />
      </View>
      {seccion === 'Material' && <ListaMaterial />}
      {seccion === 'Préstamos' && <Prestamos />}
      {seccion === 'Por asignatura' && <Necesidades />}
    </View>
  )
}
