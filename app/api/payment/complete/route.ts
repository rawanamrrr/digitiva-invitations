import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { createAdminClient } from "@/lib/supabase/server"
import { isSiteCurrency } from "@/lib/site-currencies"
import { sendPaymentConfirmationEmail } from "@/lib/email"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { invitationId, orderCurrency } = await req.json()
  if (!invitationId) {
    return NextResponse.json(
      { error: "invitationId required" },
      { status: 400 }
    )
  }

  const supabase = createAdminClient()
  
  // Optimized query with minimal data fetch
  const { data: inv } = await supabase
    .from("invitations")
    .select("id, user_id, slug, email, whatsapp, bride_name, groom_name")
    .eq("id", invitationId)
    .single()

  if (!inv || inv.user_id !== (session.user as { id: string }).id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const updatePayload: Record<string, unknown> = {
    payment_status: "paid",
    is_published: false,
    updated_at: new Date().toISOString()
  }
  if (typeof orderCurrency === "string" && isSiteCurrency(orderCurrency)) {
    updatePayload.order_currency = orderCurrency
  }

  // Use optimized update with minimal response data
  const { data, error } = await supabase
    .from("invitations")
    .update(updatePayload)
    .eq("id", invitationId)
    .select("id, payment_status, is_published, slug")
    .single()

  if (error) {
    console.error("Payment completion error:", error)
    return NextResponse.json({ error: "Failed to complete payment" }, { status: 500 })
  }

  if (typeof inv.email === "string" && inv.email.trim()) {
    try {
      await sendPaymentConfirmationEmail({
        toEmail: inv.email,
        brideName: inv.bride_name,
        groomName: inv.groom_name,
        whatsapp: inv.whatsapp,
      })
    } catch (e) {
      console.error("Failed to send customer payment confirmation email:", e)
    }
  } else {
    console.info("No customer email found on invitation; skipping payment confirmation email", {
      invitationId,
    })
  }

  return NextResponse.json(data)
}
