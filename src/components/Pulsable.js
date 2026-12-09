import { Pressable, StyleSheet } from 'react-native'

// Pressable con respuesta visual: se atenúa mientras el dedo lo pulsa
export default function Pulsable({ style, ...props }) {
  return <Pressable {...props} style={({ pressed }) => [style, pressed && styles.pulsado]} />
}

const styles = StyleSheet.create({
  pulsado: { opacity: 0.6 },
})
