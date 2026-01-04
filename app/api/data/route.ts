import { NextResponse } from 'next/server'
import { Item } from '../../../lib/types'
import { getItems, createItem } from '../../../lib/data'

export async function GET(request: Request) {
  const items: Item[] = await getItems()
  return new NextResponse(JSON.stringify(items), { status: 200 })
}

export async function POST(request: Request) {
  const { title, description } = await request.json()
  if (!title || !description) {
    return new NextResponse('Missing title or description', { status: 400 })
  }
  const item: Item = await createItem(title, description)
  return new NextResponse(JSON.stringify(item), { status: 201 })
}