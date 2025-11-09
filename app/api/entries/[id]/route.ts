import { NextRequest, NextResponse } from "next/server"
import { deleteEntry, updateEntry } from "@/lib/db"

// DELETE entry by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const entryId = parseInt(id)
    
    if (isNaN(entryId)) {
      return NextResponse.json(
        { error: "Invalid entry ID" },
        { status: 400 }
      )
    }

    const success = deleteEntry(entryId)
    
    if (!success) {
      return NextResponse.json(
        { error: "Entry not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { message: "Entry deleted successfully" },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete entry" },
      { status: 500 }
    )
  }
}

// PATCH/UPDATE entry by ID
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const entryId = parseInt(id)
    const body = await request.json()
    
    if (isNaN(entryId)) {
      return NextResponse.json(
        { error: "Invalid entry ID" },
        { status: 400 }
      )
    }

    const updatedEntry = updateEntry(entryId, body)
    
    if (!updatedEntry) {
      return NextResponse.json(
        { error: "Entry not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { entry: updatedEntry },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update entry" },
      { status: 500 }
    )
  }
}
