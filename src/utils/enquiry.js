import './enquiry.css'

// Where enquiries go.
// Paste your Web3Forms access key here (free, from https://web3forms.com).
// While it is empty, the forms open WhatsApp instead.
export const WEB3FORMS_KEY = '70049a1a-d710-4908-914c-5c239ce561a0'
// Change this to the client's WhatsApp number (country code, no +).
export const WHATSAPP_NUMBER = '916383395233'

// Pop card that slides up at the bottom of the form after sending.
function showNotice(box, title, text, ok = true) {
  box.querySelector('.enq-pop')?.remove()
  if (getComputedStyle(box).position === 'static') box.style.position = 'relative'
  const pop = document.createElement('div')
  pop.className = 'enq-pop' + (ok ? '' : ' enq-pop--err')
  pop.setAttribute('role', 'status')
  pop.innerHTML = `<span class="enq-pop__icon">${ok ? '&#10003;' : '!'}</span><span class="enq-pop__txt"><strong></strong><span></span></span><button type="button" class="enq-pop__x" aria-label="Close">&times;</button>`
  pop.querySelector('strong').textContent = title
  pop.querySelector('.enq-pop__txt span').textContent = text
  const close = () => { pop.classList.remove('is-in'); setTimeout(() => pop.remove(), 350) }
  pop.querySelector('.enq-pop__x').addEventListener('click', close)
  box.appendChild(pop)
  requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.add('is-in')))
  setTimeout(close, 6000)
}

// Collects the fields next to the clicked button (or in the submitted form)
// and emails them through Web3Forms.
export async function sendEstimate(e) {
  e.preventDefault()
  const box = e.currentTarget.closest('form') || e.currentTarget.parentElement
  const button = box.querySelector('button')
  const fields = {}
  box.querySelectorAll('input, textarea, select').forEach((field) => {
    const value = field.value.trim()
    if (!value) return
    const label =
      (field.id && box.querySelector(`label[for="${field.id}"]`)?.textContent) ||
      field.getAttribute('aria-label') ||
      field.placeholder ||
      field.name
    fields[label] = value
  })

  if (!box.querySelector('input[type="tel"]').value.trim()) {
    showNotice(box, 'Phone number needed', 'Please enter your phone number so we can call you back.', false)
    return
  }

  if (!WEB3FORMS_KEY) {
    const lines = ["Hello, I'd like a free estimate for a construction project."]
    Object.entries(fields).forEach(([label, value]) => lines.push(`${label}: ${value}`))
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener')
    return
  }

  const buttonText = button.textContent
  button.disabled = true
  button.textContent = 'Sending...'
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'New estimate request - M.A Structures website',
        from_name: 'M.A Structures website',
        ...fields,
        'Sent from page': window.location.pathname === '/' ? 'Home' : window.location.pathname.slice(1),
      }),
    })
    const result = await response.json()
    if (!result.success) throw new Error(result.message)
    box.querySelectorAll('input, textarea').forEach((field) => (field.value = ''))
    showNotice(box, 'Thank you!', "We'll get back to you shortly.")
  } catch {
    showNotice(box, 'Could not send', 'Please try again or message us on WhatsApp.', false)
  } finally {
    button.disabled = false
    button.textContent = buttonText
  }
}
