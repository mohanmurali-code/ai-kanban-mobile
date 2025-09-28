import { create } from 'zustand'

export type TaskPriority = 'low' | 'medium' | 'high' | 'critical'
export type TaskStatus = 'draft' | 'refined' | 'in-progress' | 'blocked' | 'completed'

export interface Task {
	id: string
	title: string
	description?: string
	status: TaskStatus
	priority: TaskPriority
	dueDate?: string
	createdAt: string
	updatedAt: string
	completedAt?: string
	tags?: string[]
}

export interface CalendarBlock {
	id: string
	startAt: string
	endAt: string
	taskId?: string
	category?: string
}

export interface Routine {
	id: string
	name: string
	rrule: string
	defaultEstimateMins?: number
	tags?: string[]
	streak?: number
}

export interface Settings {
	schemaVersion: string
	apparence?: never
	appearance: {
		theme: 'light' | 'dark' | 'system' | 'high-contrast'
		accentColor: string
		fontFamily: string
		fontSize: number
		lineHeight: number
	}
	data: {
		backupInterval: number
		maxBackups: number
		encryptionEnabled: boolean
		lastBackup?: string
	}
	notifications: {
		dueDateReminders: boolean
		overdueAlerts: boolean
		completionNotifications: boolean
	}
}

type TasksSlice = {
	tasks: Task[]
	addTask: (partial: Pick<Task, 'title' | 'priority' | 'dueDate'>) => void
	completeTask: (taskId: string) => void
}

type CalendarSlice = {
	blocks: CalendarBlock[]
	setBlocks: (blocks: CalendarBlock[]) => void
}

type RoutinesSlice = {
	routines: Routine[]
	setRoutines: (routines: Routine[]) => void
}

type SettingsSlice = {
	settings: Settings
	updateSettings: (partial: Partial<Settings>) => void
}

export type AppStore = TasksSlice & CalendarSlice & RoutinesSlice & SettingsSlice

function generateId(prefix: string): string {
	return `${prefix}_${Math.random().toString(36).slice(2, 10)}`
}

export const useAppStore = create<AppStore>((set, get) => ({
	// Tasks
	tasks: [],
	addTask: (partial) => {
		const now = new Date().toISOString()
		const newTask: Task = {
			id: generateId('tsk'),
			title: partial.title,
			description: '',
			status: 'draft',
			priority: partial.priority,
			dueDate: partial.dueDate,
			createdAt: now,
			updatedAt: now,
			tags: [],
		}
		set({ tasks: [newTask, ...get().tasks] })
	},
	completeTask: (taskId) => {
		const now = new Date().toISOString()
		set({
			tasks: get().tasks.map((t) =>
				t.id === taskId
					? { ...t, status: 'completed', completedAt: now, updatedAt: now }
					: t
			),
		})
	},

	// Calendar
	blocks: [],
	setBlocks: (blocks) => set({ blocks }),

	// Routines
	routines: [],
	setRoutines: (routines) => set({ routines }),

	// Settings
	settings: {
		schemaVersion: '0.1.0',
		appearance: {
			theme: 'system',
			accentColor: '#7c3aed',
			fontFamily: 'System',
			fontSize: 16,
			lineHeight: 1.5,
		},
		data: {
			backupInterval: 24,
			maxBackups: 7,
			encryptionEnabled: false,
		},
		notifications: {
			dueDateReminders: true,
			overdueAlerts: true,
			completionNotifications: false,
		},
	},
	updateSettings: (partial) => set({ settings: { ...get().settings, ...partial } }),
}))

