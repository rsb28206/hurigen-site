import { useState, useCallback } from 'react';
import AdSpace from './AdSpace';

type OutputFormat = 'bracket' | 'hiragana';
type GradeLevel = 'all' | '1' | '2' | '3' | '4' | '5' | '6' | 'junior';

interface ConvertedToken {
  surface: string;
  reading: string;
  hasKanji: boolean;
}

export default function FuriganaConverter() {
  const [inputText, setInputText] = useState('');
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('bracket');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>('all');
  const [convertedTokens, setConvertedTokens] = useState<ConvertedToken[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConverted, setIsConverted] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const hasKanji = (str: string): boolean => {
    return /[\u4e00-\u9faf\u3400-\u4dbf]/.test(str);
  };

  const katakanaToHiragana = (str: string): string => {
    return str.replace(/[\u30a1-\u30f6]/g, (match) =>
      String.fromCharCode(match.charCodeAt(0) - 0x60)
    );
  };

  const handleConvert = useCallback(async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setIsConverted(false);

    try {
      // Dynamic import of kuromoji
      const kuromoji = await import('kuromoji');

      const tokenizer = await new Promise<ReturnType<typeof kuromoji.builder>['build'] extends (callback: (err: Error | null, tokenizer: infer T) => void) => void ? T : never>((resolve, reject) => {
        kuromoji
          .builder({ dicPath: '/dict' })
          .build((err, tokenizer) => {
            if (err) reject(err);
            else resolve(tokenizer);
          });
      });

      const tokens = tokenizer.tokenize(inputText);

      const converted: ConvertedToken[] = tokens.map((token) => {
        const surface = token.surface_form;
        const reading = token.reading ? katakanaToHiragana(token.reading) : surface;
        const hasKanjiChar = hasKanji(surface);

        return {
          surface,
          reading,
          hasKanji: hasKanjiChar && surface !== reading,
        };
      });

      setConvertedTokens(converted);
      setIsConverted(true);
    } catch (error) {
      // Fallback: simple kanji detection without kuromoji
      const fallbackTokens: ConvertedToken[] = inputText.split('').map((char) => ({
        surface: char,
        reading: char,
        hasKanji: hasKanji(char),
      }));
      setConvertedTokens(fallbackTokens);
      setIsConverted(true);
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  const getFormattedOutput = useCallback((): string => {
    if (!isConverted || convertedTokens.length === 0) return '';

    return convertedTokens
      .map((token) => {
        if (!token.hasKanji) return token.surface;

        switch (outputFormat) {
          case 'bracket':
            return `${token.surface}（${token.reading}）`;
          case 'hiragana':
            return token.reading;
          default:
            return token.surface;
        }
      })
      .join('');
  }, [convertedTokens, outputFormat, isConverted]);

  const handleCopy = useCallback(async () => {
    const text = getFormattedOutput();
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  }, [getFormattedOutput]);

  const handleClear = useCallback(() => {
    setInputText('');
    setConvertedTokens([]);
    setIsConverted(false);
  }, []);

  const renderPreview = () => {
    if (!isConverted || convertedTokens.length === 0) {
      return (
        <p className="text-white/30 italic">
          変換結果がここに表示されます
        </p>
      );
    }

    return (
      <span className="ruby-preview">
        {convertedTokens.map((token, index) => {
          if (!token.hasKanji) {
            return <span key={index}>{token.surface}</span>;
          }
          return (
            <ruby key={index}>
              {token.surface}
              <rt>{token.reading}</rt>
            </ruby>
          );
        })}
      </span>
    );
  };

  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-[#1e1e1e] p-6 rounded-xl border border-white/10 shadow-xl">
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 flex items-center">
              <span className="material-icons text-sm mr-2">settings</span> 変換設定
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold block mb-2 text-white/40 uppercase tracking-tighter">
                  出力形式
                </label>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={() => setOutputFormat('bracket')}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors flex items-center justify-between ${
                      outputFormat === 'bracket'
                        ? 'border-[#14b8a6]/50 bg-[#14b8a6]/10 text-[#14b8a6]'
                        : 'border-white/5 bg-white/5 hover:bg-white/10 text-white/70'
                    }`}
                  >
                    括弧書き（漢字）
                    {outputFormat === 'bracket' && (
                      <span className="material-icons text-sm">check_circle</span>
                    )}
                  </button>
                  <button
                    onClick={() => setOutputFormat('hiragana')}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors flex items-center justify-between ${
                      outputFormat === 'hiragana'
                        ? 'border-[#14b8a6]/50 bg-[#14b8a6]/10 text-[#14b8a6]'
                        : 'border-white/5 bg-white/5 hover:bg-white/10 text-white/70'
                    }`}
                  >
                    ひらがなのみ
                    {outputFormat === 'hiragana' && (
                      <span className="material-icons text-sm">check_circle</span>
                    )}
                  </button>
                </div>
              </div>
              <hr className="border-white/5" />
              <div>
                <label className="text-[10px] font-bold block mb-2 text-white/40 uppercase tracking-tighter">
                  対象学年（この学年以下の漢字は振らない）
                </label>
                <select
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value as GradeLevel)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg text-sm text-white/80 focus:ring-1 focus:ring-[#14b8a6] focus:border-[#14b8a6] px-3 py-2.5 outline-none appearance-none"
                >
                  <option value="all" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    一般（すべての漢字）
                  </option>
                  <option value="1" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    小学1年生
                  </option>
                  <option value="2" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    小学2年生
                  </option>
                  <option value="3" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    小学3年生
                  </option>
                  <option value="4" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    小学4年生
                  </option>
                  <option value="5" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    小学5年生
                  </option>
                  <option value="6" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    小学6年生
                  </option>
                  <option value="junior" className="bg-[#1e1e1e] text-[#f5f5f5]">
                    中学生以上
                  </option>
                </select>
              </div>
            </div>
          </div>

          <AdSpace size="rectangle" />
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 flex flex-col space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow min-h-[500px]">
            {/* Input Panel */}
            <div className="flex flex-col bg-[#1e1e1e] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-white/5 flex justify-between items-center bg-[#2a2a2a]/50">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center">
                  <span className="material-icons text-sm mr-2 text-[#14b8a6]">edit_note</span>{' '}
                  入力テキスト
                </span>
                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-white/30 border border-white/5">
                  {inputText.length} / 2,000
                </span>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value.slice(0, 2000))}
                className="flex-grow w-full p-6 bg-transparent border-none focus:ring-0 text-[#f5f5f5] text-lg leading-relaxed resize-none custom-scrollbar placeholder:text-white/20 outline-none"
                placeholder="ここに変換したい日本語の文章を入力してください..."
              />
              <div className="p-3 bg-[#2a2a2a]/30 flex justify-end">
                <button
                  onClick={handleClear}
                  className="text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-white/60 flex items-center transition-colors"
                >
                  <span className="material-icons text-sm mr-1">delete_outline</span> クリア
                </button>
              </div>
            </div>

            {/* Output Panel */}
            <div className="flex flex-col bg-[#1e1e1e] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-white/5 flex justify-between items-center bg-[#2a2a2a]/50">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center">
                  <span className="material-icons text-sm mr-2 text-[#14b8a6]">auto_awesome</span>{' '}
                  変換結果
                </span>
                <button
                  onClick={handleCopy}
                  disabled={!isConverted}
                  className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg flex items-center transition-all active:scale-95 ${
                    copySuccess
                      ? 'bg-green-500 text-white'
                      : isConverted
                        ? 'bg-[#14b8a6] text-[#121212] shadow-[#14b8a6]/20'
                        : 'bg-white/10 text-white/30 cursor-not-allowed'
                  }`}
                >
                  <span className="material-icons text-[12px] mr-1">
                    {copySuccess ? 'check' : 'content_copy'}
                  </span>
                  {copySuccess ? 'コピー完了' : 'コピー'}
                </button>
              </div>
              <div className="flex-grow p-6 text-[#f5f5f5] text-lg leading-[2.5] custom-scrollbar overflow-y-auto select-all">
                {renderPreview()}
              </div>
              <div className="p-3 bg-[#14b8a6]/5 border-t border-[#14b8a6]/10 flex items-center justify-between">
                <span className="text-[10px] text-[#14b8a6]/70 italic">
                  {isConverted ? '※ふりがな付きプレビュー' : '※変換ボタンを押してください'}
                </span>
              </div>
            </div>
          </div>

          {/* Convert Button */}
          <div className="flex justify-center pt-2">
            <button
              onClick={handleConvert}
              disabled={isLoading || !inputText.trim()}
              className={`font-black py-5 px-16 rounded-2xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 flex items-center text-xl uppercase tracking-widest ${
                isLoading || !inputText.trim()
                  ? 'bg-white/20 text-white/40 cursor-not-allowed shadow-none'
                  : 'bg-[#14b8a6] hover:bg-teal-400 text-[#121212] shadow-[#14b8a6]/20'
              }`}
            >
              {isLoading ? (
                <>
                  <span className="material-icons mr-3 animate-spin">refresh</span> 変換中...
                </>
              ) : (
                <>
                  <span className="material-icons mr-3">bolt</span> ふりがなを振る
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
