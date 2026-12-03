// Menggabungkan path aset dengan base path Vite.
// Penting untuk GitHub Pages: /nama-repo/assets/... bukan /assets/...
export const asset = (path = '') => {
  const clean = String(path).replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
