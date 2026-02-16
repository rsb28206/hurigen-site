export default function AboutSection() {
  return (
    <section id="about" className="bg-[#2a2a2a]/20 py-16 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-12 text-center text-[#f5f5f5]">このツールについて</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center group">
            <div className="w-16 h-16 bg-[#14b8a6]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#14b8a6]/20 group-hover:bg-[#14b8a6]/20 transition-colors">
              <span className="material-icons text-[#14b8a6] text-3xl">school</span>
            </div>
            <h4 className="font-bold mb-3 text-[#f5f5f5]">学習をサポート</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              学年別フィルター機能で、習っていない漢字だけにルビを振ることができます。
            </p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-[#14b8a6]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#14b8a6]/20 group-hover:bg-[#14b8a6]/20 transition-colors">
              <span className="material-icons text-[#14b8a6] text-3xl">language</span>
            </div>
            <h4 className="font-bold mb-3 text-[#f5f5f5]">日本語学習者に</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              日本で働く外国人の方や日本語学習者の読解をサポートします。
            </p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-[#14b8a6]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#14b8a6]/20 group-hover:bg-[#14b8a6]/20 transition-colors">
              <span className="material-icons text-[#14b8a6] text-3xl">verified</span>
            </div>
            <h4 className="font-bold mb-3 text-[#f5f5f5]">高精度な変換</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              形態素解析エンジンを使用し、文脈に応じた適切な読みを提供します。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
