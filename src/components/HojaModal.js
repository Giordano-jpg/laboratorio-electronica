import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View, StyleSheet } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colores } from '../estilos'

// Ventana que sube desde abajo, usada por los formularios y el detalle de un puesto.
// En el móvil evita que el teclado tape los campos y respeta la zona segura inferior.
export default function HojaModal({ onCerrar, children }) {
  const insets = useSafeAreaInsets()

  return (
    <Modal animationType="slide" transparent onRequestClose={onCerrar}>
      <KeyboardAvoidingView
        style={styles.fondo}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Pulsar fuera de la hoja la cierra */}
        <Pressable style={styles.fuera} onPress={onCerrar} />
        <View style={[styles.hoja, { paddingBottom: insets.bottom }]}>
          <ScrollView contentContainerStyle={styles.contenido} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  fuera: { flex: 1 },
  hoja: {
    backgroundColor: colores.fondo,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '90%',
  },
  contenido: { padding: 16, gap: 8 },
})
