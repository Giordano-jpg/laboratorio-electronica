import { Text } from 'react-native'
import { DefaultTheme, ThemeProvider } from 'expo-router'
import { Tabs } from 'expo-router/js-tabs'
import { AppProvider } from '../context/AppContext'
import SelectorRol from '../components/SelectorRol'

const icono = (emoji) => () => <Text style={{ fontSize: 18 }}>{emoji}</Text>

export default function RootLayout() {
  return (
    <AppProvider>
      <ThemeProvider value={DefaultTheme}>
        <Tabs screenOptions={{ headerRight: () => <SelectorRol /> }}>
          <Tabs.Screen name="index" options={{ title: 'Turnos', tabBarIcon: icono('📅') }} />
          <Tabs.Screen name="libre" options={{ title: 'Acceso libre', tabBarIcon: icono('🕒') }} />
          <Tabs.Screen name="inventario" options={{ title: 'Inventario', tabBarIcon: icono('📦') }} />
          <Tabs.Screen name="puestos" options={{ title: 'Puestos', tabBarIcon: icono('🖥️') }} />
        </Tabs>
      </ThemeProvider>
    </AppProvider>
  )
}
