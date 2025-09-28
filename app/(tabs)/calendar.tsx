import React, { useMemo, useState } from 'react'
import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import { useAppStore } from '../store'

type Mode = 'day' | 'week'

export default function CalendarScreen() {
	const [mode, setMode] = useState<Mode>('day')
	const blocks = useAppStore((s) => s.blocks)
	const tasks = useAppStore((s) => s.tasks)

	const visibleBlocks = useMemo(() => {
		// For skeleton, just return all blocks; later filter by day/week range
		return blocks
	}, [blocks])

	return (
		<View style={{ flex: 1, padding: 16, gap: 16 }}>
			<View style={{ flexDirection: 'row', gap: 8 }}>
				<ToggleButton label="Day" active={mode === 'day'} onPress={() => setMode('day')} />
				<ToggleButton label="Week" active={mode === 'week'} onPress={() => setMode('week')} />
			</View>

			<FlatList
				data={visibleBlocks}
				keyExtractor={(b) => b.id}
				renderItem={({ item }) => {
					const linkedTask = item.taskId ? tasks.find((t) => t.id === item.taskId) : undefined
					return (
						<View style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 12, marginBottom: 8 }}>
							<Text style={{ fontWeight: '600' }}>{formatRange(item.startAt, item.endAt)}</Text>
							{linkedTask ? <Text style={{ color: '#374151' }}>{linkedTask.title}</Text> : <Text style={{ color: '#6b7280' }}>Unassigned block</Text>}
						</View>
					)
				}}
				ListEmptyComponent={<Text style={{ textAlign: 'center', color: '#6b7280' }}>No calendar blocks</Text>}
			/>
		</View>
	)
}

function ToggleButton({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
	return (
		<TouchableOpacity
			onPress={onPress}
			style={{
				paddingVertical: 8,
				paddingHorizontal: 12,
				borderRadius: 6,
				backgroundColor: active ? '#111827' : '#e5e7eb',
			}}
		>
			<Text style={{ color: active ? 'white' : '#111827' }}>{label}</Text>
		</TouchableOpacity>
	)
}

function formatRange(startIso: string, endIso: string): string {
	try {
		const s = new Date(startIso)
		const e = new Date(endIso)
		const opts: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' }
		return `${s.toLocaleDateString()} ${s.toLocaleTimeString([], opts)} – ${e.toLocaleTimeString([], opts)}`
	} catch {
		return `${startIso} – ${endIso}`
	}
}





