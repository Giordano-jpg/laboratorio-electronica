import { Text, View, StyleSheet } from 'react-native'
import { estilos } from '../estilos'

// Un campo de formulario: su nombre arriba, el control y, si algo falla, el aviso en rojo justo debajo
export default function Campo({ etiqueta, error, children }) {
  return (
    <View style={styles.campo}>
      {etiqueta ? <Text style={error ? estilos.error : estilos.suave}>{etiqueta}</Text> : null}
      {children}
      {error ? <Text style={estilos.error}>{error}</Text> : null}
    </View>
  )
}

// Aviso junto al botón de guardar cuando hay campos marcados en rojo (pueden quedar fuera de la pantalla)
export function AvisoErrores({ errores, general }) {
  const hayCampos = Object.values(errores).some(Boolean)
  if (general) return <Text style={estilos.error}>{general}</Text>
  return hayCampos ? <Text style={estilos.error}>Revisa los campos marcados en rojo.</Text> : null
}

const styles = StyleSheet.create({
  campo: { gap: 6 },
})
