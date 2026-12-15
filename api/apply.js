// Vercel serverless function: emails a job application through Resend.
// Needs RESEND_API_KEY set as an environment variable (never in front-end code).
// Optional: CAREERS_TO_EMAIL (where applications go) and RESEND_FROM (a sender on a verified domain).

const TO = process.env.CAREERS_TO_EMAIL || 'mastructures2019@gmail.com'
const FROM = process.env.RESEND_FROM || 'M.A Structures Careers <onboarding@resend.dev>'
const MAX_FILE_BYTES = 3 * 1024 * 1024
const ALLOWED_EXT = ['pdf', 'doc', 'docx']

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const clip = (s, n) => String(s ?? '').trim().slice(0, n)

function send(res, status, data) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(data))
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'Method not allowed' })
  const key = process.env.RESEND_API_KEY
  if (!key) return send(res, 500, { ok: false, error: 'Email is not configured' })

  let body = req.body
  if (typeof body === 'string') { try { body = JSON.parse(body) } catch { body = null } }
  if (!body || typeof body !== 'object') return send(res, 400, { ok: false, error: 'Invalid request' })

  // Honeypot: bots fill hidden fields, people don't.
  if (body.website) return send(res, 200, { ok: true })

  const role = clip(body.role, 80)
  const name = clip(body.name, 100)
  const phone = clip(body.phone, 30)
  const email = clip(body.email, 120)
  const experience = clip(body.experience, 60)
  const location = clip(body.location, 80)
  const qualification = clip(body.qualification, 80)
  const college = clip(body.college, 120)
  const passedOutYear = clip(body.passedOutYear, 4)
  const message = clip(body.message, 3000)

  if (!role || !name || !phone) return send(res, 400, { ok: false, error: 'Name, phone and role are required' })
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { ok: false, error: 'Please enter a valid email' })
  if (!location || !qualification) return send(res, 400, { ok: false, error: 'Location and qualification are required' })
  const yr = Number(passedOutYear)
  if (!Number.isInteger(yr) || yr < 1980 || yr > new Date().getFullYear() + 1) return send(res, 400, { ok: false, error: 'Please enter a valid passed-out year' })
  if (!body.resume || !body.resume.content) return send(res, 400, { ok: false, error: 'Please attach your resume' })

  const attachments = []
  if (body.resume && body.resume.content) {
    const filename = clip(body.resume.filename, 120).replace(/[^\w.\- ]/g, '_') || 'resume.pdf'
    const ext = filename.split('.').pop().toLowerCase()
    if (!ALLOWED_EXT.includes(ext)) return send(res, 400, { ok: false, error: 'CV must be PDF or Word' })
    const content = String(body.resume.content)
    if (content.length * 0.75 > MAX_FILE_BYTES) return send(res, 400, { ok: false, error: 'CV is larger than 3 MB' })
    attachments.push({ filename, content })
  }

  const rows = [['Role', role], ['Name', name], ['Phone', phone], ['Email', email], ['Current location', location], ['Qualification', qualification], ['Passed-out year', String(yr)], ['College / Institute', college || '-'], ['Experience', experience || '-']]
  const html = `
    <h2 style="font-family:Arial,sans-serif;margin:0 0 12px">New job application: ${esc(role)}</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><strong>${esc(v)}</strong></td></tr>`).join('')}
    </table>
    ${message ? `<p style="font-family:Arial,sans-serif;font-size:14px;margin-top:16px;white-space:pre-wrap">${esc(message)}</p>` : ''}
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#999;margin-top:20px">Sent from the Careers page of the M.A Structures website.${attachments.length ? ' CV attached.' : ''}</p>`

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        subject: `Job application: ${role} - ${name}`,
        html,
        ...(email ? { reply_to: email } : {}),
        ...(attachments.length ? { attachments } : {}),
      }),
    })
    if (!r.ok) {
      const detail = await r.text()
      console.error('Resend error', r.status, detail)
      return send(res, 502, { ok: false, error: 'Could not send' })
    }
    return send(res, 200, { ok: true })
  } catch (err) {
    console.error('Resend request failed', err)
    return send(res, 502, { ok: false, error: 'Could not send' })
  }
}
