import { formatQty, type ShoppingItem } from './model'

export function shoppingListFile(groups: { category: string; items: ShoppingItem[] }[]): File {
  const text = groups.map(({ category, items }) => [
    category,
    ...items.map((item) => {
      const qty = formatQty(item.quantity, item.unit)
      return qty ? `• ${item.name_snapshot} (${qty})` : `• ${item.name_snapshot}`
    }),
  ].join('\n')).join('\n\n')
  return new File([text + '\n'], 'spisok-pokupok.txt', { type: 'text/plain;charset=utf-8' })
}

export function downloadShoppingList(file: File) {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function shareShoppingList(file: File) {
  const payload = { files: [file] }
  if (!navigator.share || !navigator.canShare?.(payload)) {
    downloadShoppingList(file)
    return
  }
  try {
    await navigator.share(payload)
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError')) throw error
  }
}
