export default function Header() {
  return (
    <header className="bg-[#121212] border-b border-white/5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-[#14b8a6] p-1.5 rounded-lg shadow-lg shadow-[#14b8a6]/20">
            <span className="material-icons text-[#121212] text-2xl font-bold">translate</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#f5f5f5]">
            <span className="text-[#14b8a6]">Furi</span>Gana{' '}
            <span className="hidden md:inline text-white/30 font-normal">| ふりがな自動変換</span>
          </h1>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/60">
          <a className="hover:text-[#14b8a6] transition-colors" href="#about">
            使い方
          </a>
          <a className="hover:text-[#14b8a6] transition-colors" href="#dictionary">
            辞書について
          </a>
        </nav>
      </div>
    </header>
  );
}
