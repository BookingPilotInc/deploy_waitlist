import nodemailer from 'nodemailer'

interface FormPayload {
  form_name: string
  data: Record<string, string>
  created_at: string
  id: string
}

export default async (req: Request) => {
  const body = await req.json()
  const payload: FormPayload = body.payload

  if (payload.form_name !== 'domain-enquiry') {
    return new Response('OK')
  }

  const { name, email, phone, offer, message } = payload.data

  const gmailPassword = Netlify.env.get('GMAIL_APP_PASSWORD')

  if (!gmailPassword) {
    console.error('GMAIL_APP_PASSWORD environment variable is not set — email notifications disabled')
    return new Response('OK')
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: 'bookingcopilot@gmail.com',
      pass: gmailPassword,
    },
  })

  // --- Notification email to site owners ---
  const notificationHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 8px;">
      <h2 style="color: #0099cc; border-bottom: 2px solid #0099cc; padding-bottom: 10px;">
        New Domain Purchase Enquiry
      </h2>
      <p style="font-size: 16px; color: #333;">
        <strong>Domain:</strong> BookingPilot.ai
      </p>
      <hr style="border: 1px solid #ddd;" />
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; color: #666; width: 140px;"><strong>Name:</strong></td>
          <td style="padding: 8px 0; color: #333;">${name || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #666;"><strong>Email:</strong></td>
          <td style="padding: 8px 0; color: #333;">${email || 'Not provided'}</td>
        </tr>
        ${phone ? `<tr>
          <td style="padding: 8px 0; color: #666;"><strong>Phone:</strong></td>
          <td style="padding: 8px 0; color: #333;">${phone}</td>
        </tr>` : ''}
        ${offer ? `<tr>
          <td style="padding: 8px 0; color: #666;"><strong>Offer Amount:</strong></td>
          <td style="padding: 8px 0; color: #0099cc; font-weight: bold;">${offer}</td>
        </tr>` : ''}
        ${message ? `<tr>
          <td style="padding: 8px 0; color: #666; vertical-align: top;"><strong>Message:</strong></td>
          <td style="padding: 8px 0; color: #333;">${message}</td>
        </tr>` : ''}
      </table>
      <hr style="border: 1px solid #ddd; margin-top: 16px;" />
      <p style="font-size: 12px; color: #999; margin-top: 16px;">
        This enquiry was submitted via the BookingPilot.ai domain sale page.
        Reply directly to this email to respond to the enquirer.
      </p>
    </div>
  `

  // --- Confirmation email to enquirer ---
  const confirmationHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 8px;">
      <h2 style="color: #0099cc; border-bottom: 2px solid #0099cc; padding-bottom: 10px;">
        We've Received Your Enquiry
      </h2>
      <p style="font-size: 16px; color: #333;">Hi ${name || 'there'},</p>
      <p style="color: #333;">
        Thank you for your interest in acquiring <strong>BookingPilot.ai</strong>. Your enquiry has been received and we will get back to you as soon as possible.
      </p>
      <h3 style="color: #555; margin-top: 24px;">Your Enquiry Details</h3>
      <table style="width: 100%; border-collapse: collapse; background: #fff; border-radius: 6px; overflow: hidden;">
        ${offer ? `<tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 12px; color: #666; width: 130px;"><strong>Offer:</strong></td>
          <td style="padding: 10px 12px; color: #0099cc; font-weight: bold;">${offer}</td>
        </tr>` : ''}
        ${message ? `<tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 12px; color: #666; vertical-align: top;"><strong>Message:</strong></td>
          <td style="padding: 10px 12px; color: #333;">${message}</td>
        </tr>` : ''}
      </table>
      <p style="color: #555; margin-top: 24px;">
        We typically respond within 24 hours. In the meantime, if you have any urgent questions, feel free to reply to this email.
      </p>
      <p style="color: #999; font-size: 12px; margin-top: 32px;">
        © BookingPilot™ — BookingPilot.ai Premium Domain
      </p>
    </div>
  `

  try {
    // Send notification to site owners
    await transporter.sendMail({
      from: '"BookingPilot Domain Sale" <bookingcopilot@gmail.com>',
      to: 'bookingcopilot@gmail.com',
      bcc: 'singh.rohit9986@gmail.com',
      replyTo: email,
      subject: `Domain Enquiry: BookingPilot.ai — from ${name}`,
      html: notificationHtml,
    })
    console.log('Domain enquiry notification sent to site owners')

    // Send confirmation to the enquirer (only if they provided a valid email)
    if (email) {
      await transporter.sendMail({
        from: '"BookingPilot Domain Sale" <bookingcopilot@gmail.com>',
        to: email,
        subject: 'We received your enquiry about BookingPilot.ai',
        html: confirmationHtml,
      })
      console.log('Confirmation email sent to enquirer:', email)
    }
  } catch (error) {
    console.error('Failed to send domain enquiry email:', error)
  }

  return new Response('OK')
}
