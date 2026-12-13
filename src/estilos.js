import { Platform, StyleSheet } from 'react-native'

export const colores = {
  fondo: '#f4f6f8',
  tarjeta: '#ffffff',
  texto: '#111111',
  suave: '#666666',
  borde: '#d0d5dd',
  primario: '#0b5ed7',
  primarioClaro: '#e6f0ff',
  peligro: '#c62828',
  aviso: '#b26a00',
}

// Estilos compartidos por todas las pantallas
export const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  contenido: { padding: 16, gap: 8 },
  titulo: { fontSize: 18, fontWeight: 'bold', color: colores.texto },
  texto: { color: colores.texto },
  suave: { color: colores.suave },
  error: { color: colores.peligro },
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colores.borde,
    padding: 12,
    gap: 2,
    // Las sombras se escriben distinto en cada plataforma
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3 },
      android: { elevation: 2 },
      default: { boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
    }),
  },
  input: {
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 8,
    padding: 10,
    color: colores.texto,
    backgroundColor: colores.tarjeta,
  },
  // Campo con un error: borde rojo (el aviso va debajo, con el componente Campo)
  inputError: { borderColor: colores.peligro, borderWidth: 2 },
  boton: {
    backgroundColor: colores.primario,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonTexto: { color: '#fff', fontWeight: '600' },
  botonSecundario: {
    borderWidth: 1,
    borderColor: colores.borde,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonSecundarioTexto: { color: colores.texto, fontWeight: '600' },
  botonPeligro: {
    borderWidth: 1,
    borderColor: colores.peligro,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonPeligroTexto: { color: colores.peligro, fontWeight: '600' },
})
