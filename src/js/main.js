import '../scss/styles.scss'

const menuToggle = document.querySelector('.menu-toggle')
const navLinks = document.querySelector('.nav-links')

menuToggle?.addEventListener('click', () => {
	const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
	menuToggle.setAttribute('aria-expanded', String(!isExpanded))
	menuToggle.setAttribute('aria-label', isExpanded ? '開啟導覽選單' : '關閉導覽選單')
	navLinks?.classList.toggle('is-open', !isExpanded)
})

navLinks?.querySelectorAll('a').forEach((link) => {
	link.addEventListener('click', () => {
		menuToggle?.setAttribute('aria-expanded', 'false')
		menuToggle?.setAttribute('aria-label', '開啟導覽選單')
		navLinks.classList.remove('is-open')
	})
})

const contactForm = document.querySelector('.contact-form')
contactForm?.addEventListener('submit', (event) => {
	event.preventDefault()
	const formData = new FormData(contactForm)
	const name = String(formData.get('name') || '').trim()
	const message = contactForm.querySelector('.form-message')
	if (message) message.textContent = `${name}，謝謝你！活動最新消息即將與你分享。`
	contactForm.reset()
})