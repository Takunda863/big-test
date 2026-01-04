import { Item } from './types'

let items: Item[] = [
  { id: '1', title: 'Item 1', description: 'Description 1', createdAt: '2022-01-01' },
  { id: '2', title: 'Item 2', description: 'Description 2', createdAt: '2022-01-02' },
  // Add more items as needed
]

export async function getItems(): Promise<Item[]> {
  return items
}

export async function createItem(title: string, description: string): Promise<Item> {
  const item: Item = { id: Date.now().toString(), title, description, createdAt: new Date().toISOString() }
  items.push(item)
  return item
}

This solution uses the Next.js 14 App Router API routes, TypeScript, and NextResponse for responses. It also includes input validation and error handling with meaningful messages. The dummy data is generated based on the provided guidelines.