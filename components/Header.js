export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex justify-between items-center">
          <div className="text-xl font-bold">Ваше Агентство</div>
          <div className="space-x-6">
            <a href="/" className="text-gray-600 hover:text-blue-600">Главная</a>
            <a href="/services" className="text-gray-600 hover:text-blue-600">Услуги</a>
            <a href="/portfolio" className="text-gray-600 hover:text-blue-600">Портфолио</a>
            <a href="/team" className="text-gray-600 hover:text-blue-600">Команда</a>
          </div>
        </nav>
      </div>
    </header>
  );
}