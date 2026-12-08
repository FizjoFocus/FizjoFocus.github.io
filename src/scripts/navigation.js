// NAWIGACJA: jedno źródło stanu dla hamburgera i podmenu.
const burger = document.getElementById('nav-icon2')
const navbar = document.querySelector('.navbar')
const navContainer = document.querySelector('.navbar_nav-container')
const dropdownItems = Array.from(document.querySelectorAll('.navbar_dropdown'))
const desktopNav = window.matchMedia('(min-width: 900px)')
const desktopTouch = window.matchMedia('(hover: none) and (pointer: coarse)')

const setDropdownExpanded = (item, expanded) => {
	item.querySelector('.navbar_dropdown-btn')?.setAttribute('aria-expanded', String(expanded))
	const menu = item.querySelector('.navbar_dropdown-menu')
	if (menu) menu.inert = !expanded
}
const syncMobile = () => {
	if (!navContainer) return
	const mobile = !desktopNav.matches
	const open = navContainer.classList.contains('show-menu')
	const sub = mobile && navContainer.classList.contains('sub-menu-active')
	navContainer.inert = mobile && !open
	navContainer.querySelectorAll('.navbar_nav > li:not(.navbar_dropdown), .navbar_dropdown-btn').forEach(el => { el.inert = sub })
}


const closeMenu = (restoreFocus = false) => {
	if (!navContainer) return
	navContainer.classList.remove('show-menu', 'sub-menu-active')
	burger?.classList.remove('open')
	burger?.setAttribute('aria-expanded', 'false')
	burger?.setAttribute('aria-label', 'Otwórz menu')
	document.body.classList.remove('menu-open', 'desktop-menu-open')
	navbar?.classList.remove('navbar-desktop-show-navbar')
	dropdownItems.forEach(item => {
		item.querySelector('.navbar_dropdown-menu')?.classList.remove('slide-left')
		item.classList.remove('is-open')
		setDropdownExpanded(item, false)
	})
	syncMobile()
	if (restoreFocus && !desktopNav.matches) burger?.focus()
}

const openMenu = () => {
	if (desktopNav.matches || !navContainer) return
	closeMenu()
	burger?.classList.add('open')
	burger?.setAttribute('aria-expanded', 'true')
	burger?.setAttribute('aria-label', 'Zamknij menu')
	navContainer.classList.add('show-menu')
	document.body.classList.add('menu-open')
	syncMobile()
}

burger?.addEventListener('click', () => {
	const open = navContainer?.classList.contains('show-menu') || navContainer?.classList.contains('sub-menu-active')
	if (open) closeMenu()
	else openMenu()
})

dropdownItems.forEach(item => {
	const trigger = item.querySelector('.navbar_dropdown-btn')
	const menu = item.querySelector('.navbar_dropdown-menu')
	const back = item.querySelector('.navbar_dropdown-back-btn')

	trigger?.addEventListener('click', event => {
		if (desktopNav.matches) {
			if (desktopTouch.matches) {
				event.preventDefault()
				const shouldOpen = !item.classList.contains('is-open')
				dropdownItems.forEach(other => {
					other.classList.remove('is-open')
					setDropdownExpanded(other, false)
				})
					item.classList.toggle('is-open', shouldOpen)
					setDropdownExpanded(item, shouldOpen)
					if (!shouldOpen) trigger.blur()
			}
			return // Mysz: link prowadzi do sekcji strony głównej.
		}
		event.preventDefault()
		if (!menu || !navContainer) return
		dropdownItems.forEach(other => {
			other.querySelector('.navbar_dropdown-menu')?.classList.remove('slide-left')
			setDropdownExpanded(other, other === item)
		})
		navContainer.classList.add('show-menu', 'sub-menu-active')
		menu.classList.add('slide-left')
		syncMobile()
		window.setTimeout(() => {
			if (menu.classList.contains('slide-left')) back?.focus({ preventScroll: true })
		}, 360)
	})

	back?.addEventListener('click', () => {
		menu?.classList.remove('slide-left')
		navContainer?.classList.remove('sub-menu-active')
		setDropdownExpanded(item, false)
		syncMobile()
		window.setTimeout(() => {
			if (!navContainer?.classList.contains('sub-menu-active')) trigger?.focus({ preventScroll: true })
		}, 360)
	})

	// Na komputerze podmenu działa także dla klawiatury i urządzeń dotykowych.
	item.addEventListener('mouseenter', () => {
		if (desktopNav.matches) setDropdownExpanded(item, true)
	})
	item.addEventListener('mouseleave', () => {
		if (desktopNav.matches && !item.contains(document.activeElement)) setDropdownExpanded(item, false)
	})
	item.addEventListener('focusin', () => {
		if (desktopNav.matches) setDropdownExpanded(item, true)
	})
	item.addEventListener('focusout', event => {
		if (desktopNav.matches && !item.contains(event.relatedTarget) && !item.matches(':hover')) {
			setDropdownExpanded(item, false)
		}
	})
})

closeMenu()

// Gdy zmienia się tryb tablet/desktop, poprzednie podmenu i blokada scrolla znikają.
desktopNav.addEventListener('change', () => closeMenu())

document.addEventListener('click', event => {
	if (desktopNav.matches && navbar && !navbar.contains(event.target)) {
		dropdownItems.forEach(item => {
			item.classList.remove('is-open')
			setDropdownExpanded(item, false)
		})
	}
})

document.addEventListener('keydown', event => {
	if (event.key === 'Tab' && !desktopNav.matches && navContainer?.classList.contains('show-menu')) {
		const controls = [burger, ...navContainer.querySelectorAll('a, button')].filter(el =>
			el && !el.closest('[inert]') && getComputedStyle(el).visibility === 'visible' && el.getClientRects().length
		)
		const first = controls[0]
		const last = controls[controls.length - 1]
		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault()
			last?.focus()
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault()
			first?.focus()
		}
	}
	if (event.key !== 'Escape') return
	const isOpen = navContainer?.classList.contains('show-menu') || navContainer?.classList.contains('sub-menu-active')
	if (isOpen) {
		event.preventDefault()
		closeMenu(true)
		return
	}
	if (desktopNav.matches && navbar?.contains(document.activeElement)) {
		const focusedDropdown = document.activeElement.closest('.navbar_dropdown')
		if (focusedDropdown) {
			event.preventDefault()
			document.activeElement.blur()
			focusedDropdown.classList.remove('is-open')
			setDropdownExpanded(focusedDropdown, false)
		}
	}
})

// Zamykanie panelu po wybraniu docelowego linku, w tym linku do kotwicy.
navContainer?.querySelectorAll('a:not(.navbar_dropdown-btn)').forEach(link => {
	link.addEventListener('click', () => closeMenu())
})
