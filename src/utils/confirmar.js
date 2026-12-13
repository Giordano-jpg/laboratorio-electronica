import { Alert, Platform } from 'react-native'

// Alert.alert no hace nada en el navegador, así que allí se usa window.confirm
export function confirmar(titulo, mensaje, alAceptar, textoBoton = 'Aceptar') {
  if (Platform.OS === 'web') {
    if (window.confirm(`${titulo}\n${mensaje}`)) alAceptar()
    return
  }
  Alert.alert(titulo, mensaje, [
    { text: 'Cancelar', style: 'cancel' },
    { text: textoBoton, style: 'destructive', onPress: alAceptar },
  ])
}

// Aviso con un solo botón (en el navegador, window.alert)
export function avisar(titulo, mensaje) {
  if (Platform.OS === 'web') {
    window.alert(`${titulo}\n${mensaje}`)
    return
  }
  Alert.alert(titulo, mensaje)
}
