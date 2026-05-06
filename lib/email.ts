import nodemailer from "nodemailer"
import path from "path"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

const ADMIN_EMAIL = "digitivaa@gmail.com"

interface OrderDetails {
  brideName: string
  groomName: string
  eventType?: string | null
  eventDate: string
  eventTime: string
  venue: string
  packageName: string
  sections?: string[] | null
  extras?: string[] | null
  email?: string | null
  whatsapp?: string | null
  paymentMethod?: string | null
  notes?: string | null
  orderCurrency: string
  orderTotal?: number | null
  discountCode?: string | null
  discountPercentage?: number | null
}

export async function sendOrderNotification(order: OrderDetails) {
  const sectionsText = order.sections?.length
    ? order.sections.join(", ")
    : "None"
  const extrasText = order.extras?.length
    ? order.extras.join(", ")
    : "None"

  const discountText = order.discountCode
    ? `${order.discountCode} (-${order.discountPercentage}%)`
    : "None"

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fafafa; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 32px 24px; text-align: center;">
        <h1 style="color: #e0c097; margin: 0; font-size: 24px; letter-spacing: 1px;">🎉 New Order Placed!</h1>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px; width: 140px;">Couple</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; font-weight: 600;">${order.brideName} & ${order.groomName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Event Type</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">${order.eventType || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Event Date</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">${order.eventDate} at ${order.eventTime}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Venue</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">${order.venue}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Package</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; font-weight: 600; text-transform: capitalize;">${order.packageName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Sections</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; font-size: 13px;">${sectionsText}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Extras</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; font-size: 13px;">${extrasText}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Payment Method</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; text-transform: capitalize;">${order.paymentMethod || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Total</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; font-weight: 700; font-size: 18px; color: #16213e;">${order.orderTotal ?? "N/A"} ${order.orderCurrency.toUpperCase()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Discount</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">${discountText}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee; color: #888; font-size: 13px;">Email</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">${order.email || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; color: #888; font-size: 13px;">WhatsApp</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">${order.whatsapp || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; color: #888; font-size: 13px;">Notes</td>
            <td style="padding: 10px 12px;">${order.notes || "None"}</td>
          </tr>
        </table>
      </div>
      <div style="padding: 16px 24px; background: #f0f0f0; text-align: center; font-size: 12px; color: #999;">
        Digitiva Invitations — Order Notification
      </div>
    </div>
  `

  try {
    await transporter.sendMail({
      from: `"Digitiva Orders" <${process.env.GMAIL_USER}>`,
      to: ADMIN_EMAIL,
      subject: `🎊 New Order: ${order.brideName} & ${order.groomName} — ${order.packageName}`,
      html,
    })
  } catch (err) {
    // Log but don't throw — email failure shouldn't block the order
    console.error("Failed to send order notification email:", err)
  }
}

interface PaymentConfirmationDetails {
  toEmail: string
  brideName?: string | null
  groomName?: string | null
  whatsapp?: string | null
}

export async function sendPaymentConfirmationEmail(details: PaymentConfirmationDetails) {
  const couple = [details.brideName, details.groomName].filter(Boolean).join(" & ")
  const logoPath = path.join(process.cwd(), "public", "logo.png")

  const html = `
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      We’ve received your payment. Our team is preparing your invitation and will send the link shortly.
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background:#f4f7fb;margin:0;padding:0;">
      <tr>
        <td align="center" style="padding:32px 12px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;border-spacing:0;width:600px;max-width:600px;background:#ffffff;border:1px solid #e6eef8;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:22px 22px 14px;background:#ffffff;">
                <div style="text-align:center;">
                  <img src="cid:digitiva-logo" width="190" alt="Digitiva Invitations" style="display:inline-block;border:0;outline:none;text-decoration:none;height:auto;" />
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:0;background:linear-gradient(90deg,#1D5FAF 0%, #22A77A 55%, #A8D96A 100%);height:4px;line-height:4px;font-size:0;">
                &nbsp;
              </td>
            </tr>

            <tr>
              <td style="padding:22px 22px 10px;">
                <h1 style="margin:0 0 10px;font-family:Segoe UI, Arial, sans-serif;font-size:22px;line-height:1.25;color:#0b1b3a;font-weight:800;">
                  Payment received
                </h1>
                <p style="margin:0 0 14px;font-family:Segoe UI, Arial, sans-serif;font-size:14.5px;line-height:1.7;color:#334155;">
                  Thank you${couple ? ` for <strong style=\"color:#0b1b3a;\">${couple}</strong>` : ""}. We’ve received your payment and your invitation is now in production.
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:0 22px 18px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;border-spacing:0;background:#f7fbff;border:1px solid #dbeafe;border-radius:14px;">
                  <tr>
                    <td style="padding:14px 14px 6px;font-family:Segoe UI, Arial, sans-serif;font-size:12px;font-weight:800;color:#0b1b3a;letter-spacing:0.2px;">
                      What happens next
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 14px 14px;font-family:Segoe UI, Arial, sans-serif;font-size:13.5px;line-height:1.75;color:#334155;">
                      <div style="margin:0 0 8px;">
                        <span style="color:#1D5FAF;font-weight:800;">1.</span> Our team is working on your invitation.
                      </div>
                      <div style="margin:0 0 8px;">
                        <span style="color:#1D5FAF;font-weight:800;">2.</span> As soon as it’s ready, we’ll send your invitation link via email${details.whatsapp ? ` or WhatsApp (<strong style=\"color:#0b1b3a;\">${details.whatsapp}</strong>)` : " or WhatsApp"}.
                      </div>
                      <div style="margin:0;">
                        <span style="color:#1D5FAF;font-weight:800;">3.</span> If you’d like to adjust any details, simply reply to this email.
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:14px 22px;border-top:1px solid #eef2f7;background:#ffffff;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="font-family:Segoe UI, Arial, sans-serif;font-size:11.5px;line-height:1.6;color:#6b7280;">
                      © ${new Date().getFullYear()} Digitiva Invitations
                    </td>
                    <td align="right" style="font-family:Segoe UI, Arial, sans-serif;font-size:11.5px;line-height:1.6;color:#6b7280;">
                      This is an automated message
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `

  try {
    await transporter.sendMail({
      from: `"Digitiva Invitations" <${process.env.GMAIL_USER}>`,
      to: details.toEmail,
      subject: "Payment received — we’re working on your invitation",
      html,
      attachments: [
        {
          filename: "logo.png",
          path: logoPath,
          cid: "digitiva-logo",
        },
      ],
    })
  } catch (err) {
    console.error("Failed to send payment confirmation email:", err)
  }
}
