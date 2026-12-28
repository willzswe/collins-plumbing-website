const menu = document.querySelector('#navigation')
const menuToggle = document.querySelector('#menu-toggle')
const header = document.querySelector('#header')
const desktop = matchMedia('(min-width: 64rem)')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

function toggleMenu(open) {
  menu.classList.toggle('is-open', open)
  menuToggle.setAttribute('aria-expanded', String(open))
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  menuToggle.querySelector('path').setAttribute('d', open ? 'M5 5 19 19M5 19 19 5' : 'M3 6h18M3 12h18M3 18h18')
}

menuToggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('is-open')
  toggleMenu(opening)
  if (opening) menu.querySelector('a').focus({ preventScroll: true })
})
desktop.addEventListener('change', () => toggleMenu(false))
document.addEventListener('click', event => {
  if (!menuToggle.contains(event.target) && menu.classList.contains('is-open')) toggleMenu(false)
})
document.addEventListener('focusin', event => {
  if (!header.contains(event.target) && menu.classList.contains('is-open')) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    toggleMenu(false)
    menuToggle.focus()
  }
})

const navigation = [...menu.querySelectorAll('a')].map(link => ({
  link, section: document.querySelector(link.hash)
}))
function markSection() {
  const line = header.offsetHeight + Math.min(160, window.innerHeight * .22)
  for (const {link, section} of navigation) {
    const {top, bottom} = section.getBoundingClientRect()
    if (top <= line && bottom > line) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', markSection, { passive: true })
window.addEventListener('resize', markSection)
markSection()

// The scrollable list stays usable with touch, a trackpad, or a keyboard.
const services = document.querySelector('#service-list')
const dots = document.querySelector('.dots')
const cards = [...services.children]
let slideWidth, lastSlide

function currentSlide() {
  return Math.max(0, Math.min(lastSlide, Math.round(services.scrollLeft / slideWidth)))
}
function slideTo(index) {
  const slide = (index + lastSlide + 1) % (lastSlide + 1)
  services.scrollTo({ left: slide * slideWidth, behavior: reducedMotion.matches ? 'instant' : 'smooth' })
}
function showPosition() {
  const active = currentSlide()
  for (const [index, dot] of [...dots.children].entries()) {
    if (index === active) dot.setAttribute('aria-current', 'true')
    else dot.removeAttribute('aria-current')
  }
}
function measureSlides() {
  slideWidth = cards[1].offsetLeft - cards[0].offsetLeft
  lastSlide = Math.round((services.scrollWidth - services.clientWidth) / slideWidth)
  if (lastSlide + 1 !== dots.children.length) {
    dots.replaceChildren()
    for (let index = 0; index <= lastSlide; index++) {
      const dot = document.createElement('button')
      dot.setAttribute('aria-label', 'Scroll to ' + cards[index].querySelector('h3').textContent)
      dot.setAttribute('aria-controls', services.id)
      dot.addEventListener('click', () => slideTo(index))
      dots.append(dot)
    }
  }
  showPosition()
}
measureSlides()
new ResizeObserver(measureSlides).observe(services)
services.addEventListener('scroll', showPosition, { passive: true })
services.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    slideTo(currentSlide() + (event.key === 'ArrowLeft' ? -1 : 1))
  }
})

function bindArrows(parent, move) {
  parent.querySelector('.previous').addEventListener('click', () => move(-1))
  parent.querySelector('.next').addEventListener('click', () => move(1))
}
bindArrows(services.parentElement, amount => slideTo(currentSlide() + amount))

const reviews = [...document.querySelectorAll('.reviews figure')]
let reviewIndex = 0
bindArrows(document.querySelector('#testimonials'), amount => {
  reviews[reviewIndex].hidden = true
  reviewIndex = (reviewIndex + amount + reviews.length) % reviews.length
  reviews[reviewIndex].hidden = false
  document.querySelector('.review-position').textContent = `${reviewIndex + 1} / ${reviews.length}`
})

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
}

const photos = [...document.querySelectorAll('.gallery a')]
const lightbox = document.querySelector('#lightbox')
const preview = lightbox.querySelector('img')
let photoIndex = 0
function viewPhoto(index) {
  photoIndex = (index + photos.length) % photos.length
  const photo = photos[photoIndex]
  preview.src = photo.href
  preview.alt = photo.querySelector('img').alt
  lightbox.querySelector('p').textContent = `${photoIndex + 1} / ${photos.length} · ${preview.alt}`
}
photos.forEach((photo, index) => {
  photo.addEventListener('click', event => {
    event.preventDefault()
    viewPhoto(index)
    lightbox.showModal()
  })
})
bindArrows(lightbox, amount => viewPhoto(photoIndex + amount))
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') viewPhoto(photoIndex + 1)
  if (event.key === 'ArrowLeft') viewPhoto(photoIndex - 1)
})

// Keep each request specific to the job without guessing at the customer's situation.
const jobs = {
  'Leak Detection & Repair': {
    intro: 'I need help with a water leak',
    hint: 'Where have you noticed water or damp patches? When did it start?',
    quote: 'When could you take a look? I’d like a quote for tracing the leak and repairing it.',
    callback: 'to discuss the leak and arrange an inspection'
  },
  'Drain Cleaning': {
    intro: 'I need a drain cleared',
    hint: 'Which drain is affected? Is the water draining slowly or backing up?',
    quote: 'How much would it cost to clear the drain, and how soon could you come by?',
    callback: 'to discuss the blockage and when you can come by'
  },
  'Pipe Replacement': {
    intro: 'I’m looking for a plumber to replace some pipework',
    hint: 'Which pipes need replacing? Include the material or approximate length if you know it.',
    quote: 'Could you give me a quote that includes the pipes, fittings and labour? When would you be able to start?',
    callback: 'to discuss the pipework and what materials we’ll need'
  },
  'Water Heater Services': {
    intro: 'I need help with a water heater',
    hint: 'Is this an installation, repair or service? Include the heater size or model if you know it.',
    quote: 'Could you quote for the work and let me know your next available date? Would a photo of the model label help?',
    callback: 'to discuss the water heater and arrange a visit'
  },
  'Emergency Plumbing': {
    intro: 'I need an emergency plumber',
    hint: 'What happened? Is water still flowing? For immediate help, call 020 074 7372.',
    quote: 'How soon can a plumber get here, and what is the call-out fee?',
    callback: 'as soon as possible and let me know how quickly a plumber can get here'
  },
  'General Repairs': {
    intro: 'I need a plumbing repair',
    hint: 'Which tap, toilet or fitting needs attention? Tell us what’s happening.',
    quote: 'Could you give me an estimate for the repair, including any replacement parts, and let me know when you can visit?',
    callback: 'to go over the repair and the likely cost'
  },
  '': {
    intro: 'I’m looking for a plumber',
    hint: 'Describe the job and when you’d like a plumber to visit.',
    quote: 'Could you give me a free quote for this work? Let me know if you’d like photos or need to visit first.',
    callback: 'to talk through the job and your availability'
  }
}

function enquiryMessage(data, isQuote) {
  const job = jobs[data.service] ?? jobs['']
  const name = data.name.trim()
  const area = data.area.trim()
  const phone = data.phone.trim()
  const email = data.email.trim()
  const greeting = name ? `Hi Collins, this is ${name}.` : 'Hi Collins!'
  const location = area ? ` in ${area}` : ''
  const call = phone ? `call me on ${phone}` : 'call me'
  const request = isQuote ? job.quote : `Could you ${call} ${job.callback}?`
  const contact = isQuote && phone
    ? (data.service === 'Emergency Plumbing' ? `Please ${call} as soon as possible.` : `You can reach me on ${phone}.`)
    : ''

  return [
    `${greeting} ${job.intro}${location}.`,
    data.message.trim(),
    request,
    [contact, email && `My email is ${email}.`].filter(Boolean).join(' ')
  ].filter(Boolean).join('\n\n')
}

function updateDraft(form) {
  const data = Object.fromEntries(new FormData(form))
  form.elements.message.placeholder = (jobs[data.service] ?? jobs['']).hint
  form.querySelector('.message-preview p').textContent = enquiryMessage(data, form === quoteForm)
}

// Reuse the contact form markup but keep a separate draft in the modal.
const quote = document.querySelector('#quote')
const contactForm = document.querySelector('#contact-form')
const quoteForm = contactForm.cloneNode(true)
quoteForm.id = 'quote-form'
quote.append(quoteForm)
document.querySelectorAll('[data-quote]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault()
    const service = link.closest('.service')?.querySelector('h3')?.textContent
      ?? (link.closest('footer') ? link.textContent : '')
    if (service) quoteForm.elements.service.value = service
    updateDraft(quoteForm)
    quoteForm.querySelector('.message-preview').open = false
    quote.showModal()
    quote.scrollTop = 0
  })
})

function enquiryLink(data, isQuote, email) {
  const subject = isQuote ? 'Free quote request' : 'Callback request'
  const body = encodeURIComponent(enquiryMessage(data, isQuote))
  return email
    ? `mailto:collinsplumbingsev@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`
    : `https://wa.me/233200747372?text=${body}`
}

for (const form of [contactForm, quoteForm]) {
  updateDraft(form)
  const draft = form.querySelector('.message-preview')
  draft.addEventListener('toggle', () => {
    if (!draft.open) return
    const behavior = reducedMotion.matches ? 'instant' : 'smooth'
    if (form === quoteForm) {
      // Show the whole draft and send buttons, or the start of a long message.
      const heading = quote.querySelector('.quote-heading')
      quote.scrollTo({ top: draft.offsetTop - heading.offsetHeight - 8, behavior })
    } else {
      draft.scrollIntoView({ block: 'nearest', behavior })
    }
  })
  form.addEventListener('input', event => {
    event.target.setCustomValidity('')
    updateDraft(form)
  })
  form.addEventListener('submit', event => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    const digits = data.phone.replace(/\D/g, '')
    if (!data.name.trim()) form.elements.name.setCustomValidity('Please enter your name.')
    if (!/^\+?[\d\s().-]+$/.test(data.phone.trim()) || digits.length < 7 || digits.length > 15) {
      form.elements.phone.setCustomValidity('Please enter a phone number with 7 to 15 digits.')
    }
    if (!data.message.trim()) form.elements.message.setCustomValidity('Please describe what you need.')
    if (!form.reportValidity()) return
    const email = event.submitter?.value === 'email'
    const url = enquiryLink(data, form === quoteForm, email)
    if (email) window.location.href = url
    else window.open(url, '_blank', 'noopener,noreferrer')
  })
}

const map = document.querySelector('#map')
map.addEventListener('toggle', () => {
  const frame = map.querySelector('iframe')
  if (map.open && !frame.hasAttribute('src')) frame.src = frame.dataset.src
})
document.querySelector('#year').textContent = new Date().getFullYear()
