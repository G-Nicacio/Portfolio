document.documentElement.classList.add('js')

try {
  if (localStorage.getItem('portfolio-theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark'
  }
  if (window.location.pathname === '/' && !window.location.hash && localStorage.getItem('portfolio-language') === 'en') {
    window.location.replace('/en/' + window.location.search)
  }
} catch {
  // Default to the page's language and the light theme when storage is blocked.
}
