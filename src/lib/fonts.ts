import { Noto_Serif_JP, Noto_Serif_KR, Noto_Serif_SC } from 'next/font/google'

// CJK serif fallbacks. Each family matches the ABC Arizona Flare /
// Diatype aesthetic for its locale. preload:false on every CJK font
// because the subsets are large; the browser only fetches the matching
// font when its `:lang()` selector activates in typography.css.
//   • Noto Serif SC — covers zh-CN AND zh-TW glyph sets (one file, two locales)
//   • Noto Serif JP — Japanese (Hiragana, Katakana, Kanji)
//   • Noto Serif KR — Korean (Hangul + Hanja)
const notoSerifSC = Noto_Serif_SC({
  weight: ['400', '700'],
  variable: '--font-noto-serif-sc',
  display: 'swap',
  preload: false,
})

const notoSerifJP = Noto_Serif_JP({
  weight: ['400', '700'],
  variable: '--font-noto-serif-jp',
  display: 'swap',
  preload: false,
})

const notoSerifKR = Noto_Serif_KR({
  weight: ['400', '700'],
  variable: '--font-noto-serif-kr',
  display: 'swap',
  preload: false,
})

// Combine all variable className strings so all three CSS vars are
// declared on <html> and available for :lang() selectors.
const fontVariables = [
  notoSerifSC.variable,
  notoSerifJP.variable,
  notoSerifKR.variable,
].join(' ')

export default fontVariables
