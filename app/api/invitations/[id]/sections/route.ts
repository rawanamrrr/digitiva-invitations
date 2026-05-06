import { NextRequest, NextResponse } from "next/server"
import { saveSectionsDataServer, getInvitationSectionsServer } from "@/lib/supabase/server-sections"
import { PerformanceTimer } from "@/lib/performance-monitor"

/**
 * GET /api/invitations/[id]/sections
 * Fetch all sections for an invitation
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: invitationId } = await params
    console.log(`GET /api/invitations/${invitationId}/sections - Fetching...`)
    const result = await getInvitationSectionsServer(invitationId)

    console.log(`GET /api/invitations/${invitationId}/sections - Result success:`, result.success)
    if (result.success) {
      console.log(`GET /api/invitations/${invitationId}/sections - Found ${result.data?.length || 0} sections`)
    }

    if (!result.success) {
      console.error(`GET /api/invitations/${invitationId}/sections - Error:`, result.error)
      return NextResponse.json(
        { error: result.error || "Failed to fetch sections" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      sections: result.data || [],
    })
  } catch (error) {
    console.error("Error in GET /api/invitations/[id]/sections:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * POST /api/invitations/[id]/sections
 * Save/update sections for an invitation
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const timer = new PerformanceTimer("Save Sections API")
  
  try {
    const { id: invitationId } = await params
    timer.checkpoint("Params extracted")
    
    const body = await request.json()
    const { sectionsData } = body
    timer.checkpoint("Request body parsed")

    console.log("POST /api/invitations/[id]/sections - Received data:", {
      invitationId,
      sectionsData,
      sectionsCount: Object.keys(sectionsData || {}).length
    })

    if (!sectionsData || typeof sectionsData !== "object") {
      timer.end()
      return NextResponse.json(
        { error: "Invalid sections data" },
        { status: 400 }
      )
    }

    timer.checkpoint("Data validation complete")
    const result = await saveSectionsDataServer(invitationId, sectionsData)
    timer.checkpoint("Sections saved to database")

    console.log("POST /api/invitations/[id]/sections - Save result:", result)

    if (!result.success) {
      timer.end()
      return NextResponse.json(
        { error: result.error || "Failed to save sections" },
        { status: 500 }
      )
    }

    timer.end()
    return NextResponse.json({
      success: true,
      message: "Sections saved successfully",
    })
  } catch (error) {
    timer.end()
    console.error("Error in POST /api/invitations/[id]/sections:", error)
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/invitations/[id]/sections
 * Update sections (alias for POST)
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return POST(request, { params })
}
