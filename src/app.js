import { html } from '@musakui/ui'
import { createRouter } from '@musakui/ui/router'

import * as Nav from './components/nav.js'
import ToastContainer from './components/toast.js'

export const router = createRouter({
	routes: [
		{
			path: '/',
			page: () => import('./pages/main.js'),
		},
		{
			path: '/basic',
			page: () => import('./pages/basic.js'),
		},
		{
			path: '/forms',
			page: () => import('./pages/forms.js'),
		},
	],
})

export default function () {
	return html`<div class="flex h-dvh w-full overflow-hidden overscroll-none">
		<div class="flex h-full flex-1 flex-col overflow-hidden">
			${Nav.Header()}
			<div class="relative flex h-full overflow-hidden">
				${Nav.Sidebar()}
				<main class="h-full flex-1 overflow-auto">
					${router.outlet}
				</main>
			</div>
		</div>
		${ToastContainer()}
	</div>`
}
