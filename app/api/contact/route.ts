import nodemailer from 'nodemailer'


// This file runs on the server. Use environment variables.
const SMTP_HOST = process.env.SMTP_HOST
const SMTP_PORT = Number(process.env.SMTP_PORT || 587)
const SMTP_USER = process.env.SMTP_USER
const SMTP_PASS = process.env.SMTP_PASS
const TO_EMAIL = process.env.TO_EMAIL || process.env.SMTP_USER
const FROM_EMAIL = process.env.FROM_EMAIL || `no-reply@${process.env.SMTP_HOST || 'localhost'}`


if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !TO_EMAIL) {
// When building, fail early if important envs missing (helps during dev)
// Note: This check only runs at import time on the server.
console.warn('Missing SMTP env vars. Set SMTP_HOST, SMTP_USER, SMTP_PASS, TO_EMAIL')
}


export async function POST(request: Request) {
try {
const body = await request.json()
const { name, email, message } = body


if (!name || !email || !message) {
return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 })
}


const transporter = nodemailer.createTransport({
host: SMTP_HOST,
port: SMTP_PORT,
secure: process.env.SMTP_SECURE === 'true' || SMTP_PORT === 465,
auth: {
user: SMTP_USER,
pass: SMTP_PASS,
},
})


const mailText = `Name: ${name}\nEmail: ${email}\n\n${message}`
const mailHtml = `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>`


await transporter.sendMail({
from: FROM_EMAIL,
to: TO_EMAIL,
subject: `New contact message from ${name}`,
text: mailText,
html: mailHtml,
})


return new Response(JSON.stringify({ ok: true }), { status: 200 })
} catch (err: any) {
console.error('Send mail error', err)
return new Response(JSON.stringify({ error: String(err?.message || err) }), { status: 500 })
}
}


function escapeHtml(unsafe: string) {
return unsafe
.replace(/&/g, '&amp;')
.replace(/</g, '&lt;')
.replace(/>/g, '&gt;')
.replace(/"/g, '&quot;')
.replace(/'/g, '&#039;')
}