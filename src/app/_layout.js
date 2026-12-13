import { SymbolView } from 'expo-symbols'
import { StatusBar } from 'expo-status-bar'
import { DefaultTheme, ThemeProvider } from 'expo-router'
import { Tabs } from 'expo-router/js-tabs'
import { AppProvider } from '../context/AppContext'
import SelectorUsuario from '../components/SelectorUsuario'

// Iconos nativos: SF Symbols en iOS y Material Symbols en Android y web
const icono = (ios, android) => {
  const Icono = ({ color, size }) => (
    <SymbolView name={{ ios, android, web: android }} tintColor={color} size={size ?? 24} />
  )
  return Icono
}

export default function RootLayout() {
  return (
    <AppProvider>
      <ThemeProvider value={DefaultTheme}>
        <StatusBar style="dark" />
        <Tabs screenOptions={{ headerRight: () => <SelectorUsuario /> }}>
          <Tabs.Screen name="index" options={{ title: 'Turnos', tabBarIcon: icono('calendar', 'calendar_month') }} />
          <Tabs.Screen name="libre" options={{ title: 'Acceso libre', tabBarIcon: icono('clock', 'schedule') }} />
          <Tabs.Screen name="inventario" options={{ title: 'Inventario', tabBarIcon: icono('shippingbox', 'inventory_2') }} />
          <Tabs.Screen name="puestos" options={{ title: 'Puestos', tabBarIcon: icono('desktopcomputer', 'desktop_windows') }} />
        </Tabs>
      </ThemeProvider>
    </AppProvider>
  )
}
