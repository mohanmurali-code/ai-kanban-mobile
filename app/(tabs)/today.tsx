import React, { useMemo, useState } from 'react'
import { View, Text, TextInput, Button, FlatList, TouchableOpacity } from 'react-native'
import { useAppStore } from '../store'

export default function TodayScreen() {
	const tasks = useAppStore((s) => s.tasks)
	const addTask = useAppStore((s) => s.addTask)
	const completeTask = useAppStore((s) => s.completeTask)
	const [titleInput, setTitleInput] = useState('')

	const todayTasks = useMemo(() => {
		const today = new Date().toISOString().slice(0, 10)
		return tasks.filter((t) => (t.dueDate ? t.dueDate.slice(0, 10) <= today : true) && t.status !== 'completed')
	}, [tasks])

	return (
		<View style={{ flex: 1, padding: 16, gap: 16 }}>
			<View style={{ flexDirection: 'row', gap: 8 }}>
				<TextInput
					placeholder="Quick add a task"
					value={titleInput}
					onChangeText={setTitleInput}
					style={{ flex: 1, borderWidth: 1, borderColor: '#e5e7eb', padding: 12, borderRadius: 8 }}
				/>
				<Button
					title="Add"
					onPress={() => {
						if (!titleInput.trim()) return
						addTask({ title: titleInput.trim(), priority: 'medium', dueDate: new Date().toISOString() })
						setTitleInput('')
					}}
				/>
			</View>

			<FlatList
				data={todayTasks}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<View
						style={{
							padding: 12,
							borderWidth: 1,
							borderColor: '#e5e7eb',
							borderRadius: 8,
							marginBottom: 8,
							flexDirection: 'row',
							justifyContent: 'space-between',
							alignItems: 'center',
						}}
					>
						<View style={{ maxWidth: '75%' }}>
							<Text style={{ fontWeight: '600' }}>{item.title}</Text>
							<Text style={{ color: '#6b7280' }}>{item.priority}</Text>
						</View>
						<TouchableOpacity
							onPress={() => completeTask(item.id)}
							style={{ paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#22c55e', borderRadius: 6 }}
						>
							<Text style={{ color: 'white' }}>Done</Text>
						</TouchableOpacity>
					</View>
				)}
				ListEmptyComponent={<Text style={{ textAlign: 'center', color: '#6b7280' }}>No tasks for today</Text>}
			/>
		</View>
	)
}





