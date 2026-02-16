export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#121212] py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <p className="text-xs text-white/20 font-medium">
            &copy; {currentYear} FuriGana Tool. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-10 text-[11px] font-bold uppercase tracking-widest text-white/30">
          <a className="hover:text-[#14b8a6] transition-colors" href="/privacy">
            プライバシーポリシー
          </a>
          <a className="hover:text-[#14b8a6] transition-colors" href="/contact">
            お問い合わせ
          </a>
        </div>
      </div>
    </footer>
  );
}
