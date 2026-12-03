import { createInstance } from '@musakui/ui/api'

/** @import { NyaaItem } from './types' */

const itm = /** @type {{ item: NyaaItem }} */ (undefined)
const itms = /** @type {{ items: NyaaItem[] }} */ (undefined)

export const API = createInstance({
	baseUrl: 'https://api.ts.randna.me/nyaa/',
})

/** @param {NyaaItem[]} items */
export function addItems(items) {
	return API.post('list', { data: { items } }).json()
}

/** @param {NyaaItem[]} items */
export function updateItems(items) {
	return API.patch('list', { data: { items } }).json()
}

/** @param {NyaaItem[]} items */
export function upsertItems(items) {
	return API.put('list', { data: { items } }).json()
}

/** @param {NyaaItem} item */
export function updateItem(item) {
	return API.patch(`item/${item.id}`, { data: item }).json(itm)
}

/** @param {number} id */
export function deleteItem(id) {
	return API.delete(`item/${id}`).text()
}

/** @param {number} id */
export function getItem(id) {
	return API.get(`item/${id}`).json(itm)
}

/** @param {number[]} ids */
export function getItems(ids) {
	const params = { ids: ids.join(',') }
	return API.get('list', { params }).json(itms)
}

export function queryItems(params) {
	return API.get('/', { params }).json()
}

export function manageTorrents() {
	return API.get('manage').json(itms)
}

export function refreshTorrents() {
	return API.get('refresh').json()
}

export function getStaleTorrents() {
	return API.get('clear').json()
}

export function clearStaleTorrents() {
	return API.delete('clear').text()
}
