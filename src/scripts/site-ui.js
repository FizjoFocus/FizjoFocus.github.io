// Powrót do góry, pływający kontakt, tabele i aktualny rok w stopce.
const backToTop = document.querySelector('.back-to-top')
const floatingBtn = document.querySelector('.float-contact')
const header = document.querySelector('.header')
const headerHeight = header?.offsetHeight || 0

let ticking = false

window.addEventListener(
	'scroll',
	() => {
		if (!ticking) {
			requestAnimationFrame(() => {
				const scrollY = window.scrollY

				backToTop?.classList.toggle('is-visible', scrollY >= headerHeight)
				floatingBtn?.classList.toggle('is-visible', scrollY > 60)

				ticking = false
			})
			ticking = true
		}
	},
	{ passive: true },
)

document.addEventListener('DOMContentLoaded', function () {
	const tables = document.querySelectorAll('.table')

	function checkTableOverflow() {
		tables.forEach(table => {
			// Sprawdza, czy treść w środku jest szersza niż sam kontener .table
			if (table.scrollWidth > table.clientWidth) {
				table.classList.add('is-overflowing')
			} else {
				table.classList.remove('is-overflowing')
			}
		})
	}

	// Uruchom przy załadowaniu strony
	checkTableOverflow()

	// Uruchom ponownie, jeśli użytkownik zmieni rozmiar okna lub obróci ekran
	window.addEventListener('resize', checkTableOverflow)
})

const footerYear = document.getElementById('year')
if (footerYear) footerYear.textContent = new Date().getFullYear()
