export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="font-semibold text-text-primary text-sm">SmartFlow</span>
        </div>

        <div className="flex gap-6 text-xs text-text-muted">
          <a href="#how-it-works" className="hover:text-text-primary transition-colors">Как работает</a>
          <a href="#demo" className="hover:text-text-primary transition-colors">Демо</a>
          <a href="mailto:hello@smartflow.dev" className="hover:text-text-primary transition-colors">Контакты</a>
        </div>

        <p className="text-xs text-text-muted">© 2026 SmartFlow. Сделано с ♥</p>
      </div>
    </footer>
  )
}
