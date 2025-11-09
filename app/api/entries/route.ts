import { NextRequest, NextResponse } from "next/server"
import { readEntries, addEntry } from "@/lib/db"

// GET all entries
export async function GET() {
  try {
    const entries = readEntries()
    return NextResponse.json({ entries }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch entries" },
      { status: 500 }
    )
  }
}

// POST new entry
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.itemName || !body.category || !body.quantity || !body.unit || body.price === undefined) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const newEntry = addEntry({
      itemName: body.itemName,
      category: body.category,
      quantity: body.quantity,
      unit: body.unit,
      price: body.price,
      notes: body.notes || ""
    })
    
    return NextResponse.json({ entry: newEntry }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create entry" },
      { status: 500 }
    )
  }
}
