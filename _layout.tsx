import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { backgroundColor: '#ffe4ef', borderTopColor: '#ffb6c1' },
        tabBarActiveTintColor: '#d63384',
        tabBarInactiveTintColor: '#ffb6c1',
        tabBarLabelPosition: 'below-icon',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Filmes',
          headerShown: false,
          tabBarIcon: ({ color }) => <MaterialIcons name="movie" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="Series"
        options={{
          title: 'Séries',
          headerShown: false,
          tabBarIcon: ({ color }) => <MaterialIcons name="tv" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="Favoritos"
        options={{
          title: 'Favoritos',
          headerShown: false,
          tabBarIcon: ({ color }) => <MaterialIcons name="favorite" size={24} color={color} />,
        }}
      />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}