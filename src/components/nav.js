import { html, signal, computed } from '@musakui/ui'

import { toggle, $str } from '#/util/signal.js'
import { useStorageBool } from '#/util/storage.js'
import { theme, toggleTheme } from '#/util/theme.js'

const isOpen = useStorageBool('nav-open')

const themeIcons = { light: '🔆', dark: '🌙' }

export const search = signal('')

export function Header() {
	return html`<nav class="sticky top-0 flex items-center gap-2 border-b p-2">
		<button class="md:hidden" title="toggle left sidebar" @click=${toggle(isOpen)}>
			☰
		</button>
		<div><a href="/">store</a></div>
		<div class="flex-1">
			<input
				type="search"
				class="bg-input w-full max-w-sm rounded-md px-2 py-1"
				${$str(search)}
			/>
		</div>
	</nav>`
}

export function Sidebar() {
	return html`<nav
		aria-expanded=${isOpen}
		class="bg-background absolute z-999 hidden h-full flex-col overflow-hidden border-r aria-expanded:flex md:relative md:flex"
	>
		<div class="flex min-w-30 flex-col overflow-auto p-1">
			<a class="hover:bg-accent/50 rounded-sm px-2 py-1" href="/basic">Basic</a>
			<a class="hover:bg-accent/50 rounded-sm px-2 py-1" href="/forms">Forms</a>
			<a class="hover:bg-accent/50 rounded-sm px-2 py-1" href="/settings">Settings</a>
		</div>
		<button class="fixed bottom-2 left-2" title="theme toggle" @click=${toggleTheme}>
			${computed(() => themeIcons[theme.value] ?? '🖥️')}
		</button>
	</nav>`
}
