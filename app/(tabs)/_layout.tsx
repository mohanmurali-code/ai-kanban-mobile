import { Tabs } from 'expo-router'

export default function TabsLayout() {
	return (
		<Tabs>
			<Tabs.Screen name="today" options={{ title: 'Today' }} />
			<Tabs.Screen name="calendar" options={{ title: 'Calendar' }} />
			<Tabs.Screen name="routines" options={{ title: 'Routines' }} />
			<Tabs.Screen name="insights" options={{ title: 'Insights' }} />
			<Tabs.Screen name="settings" options={{ title: 'Settings' }} />
		</Tabs>
	)
}





