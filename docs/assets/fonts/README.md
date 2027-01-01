# Bundled display fonts

The following nine Japanese display faces are bundled under SIL Open Font License 1.1. Each individual license/copyright notice is included alongside the WOFF2. The new fonts retain the original glyph repertoire and names; only the container is compressed to WOFF2 where needed. These files are served from this site's own origin. User-entered text is not sent to external font services.

| Face | Source / license | Coverage |
| --- | --- | --- |
| 装甲明朝 (Soukou Mincho) | [Author's distribution (OFL)](https://booth.pm/ja/items/1028555), [distributed WOFF2](https://github.com/cornell-lrc-japanese-conversation-hour/japanese-conversation-hour-website/blob/6770352b027aca4d5f452e2a1d5182bd55227360/app/static/assets/fonts/SoukouMincho.woff2) | Japanese incl. kanji |
| 零ゴシック (Zero Gothic) | [Author's distribution (OFL)](https://booth.pm/ja/items/2658538), [distributed OTF](https://github.com/Jason9339/ocr-synth-generator/blob/fd1d8d00dd0ad42e2b742ddde0a61a2dd92b355b/fonts/ZeroGothic.otf) | Japanese incl. kanji |
| Rampart One | [Google Fonts / OFL](https://github.com/google/fonts/tree/main/ofl/rampartone) | Japanese incl. kanji |
| Train One | [Google Fonts / OFL](https://github.com/google/fonts/tree/main/ofl/trainone) | Japanese incl. kanji |
| Stick | [Google Fonts / OFL](https://github.com/google/fonts/tree/main/ofl/stick) | Japanese incl. kanji |
| Reggae One | [Google Fonts / OFL](https://github.com/google/fonts/tree/main/ofl/reggaeone) | Japanese incl. kanji |
| RocknRoll One | [Google Fonts / OFL](https://github.com/google/fonts/tree/main/ofl/rocknrollone) | Japanese incl. kanji |
| DotGothic16 | [Google Fonts / OFL](https://github.com/google/fonts/tree/main/ofl/dotgothic16) | Japanese incl. kanji |
| Palette Mosaic | [Google Fonts / OFL](https://github.com/google/fonts/tree/main/ofl/palettemosaic) | Kana; kanji uses the fallback stack |

Other proposed faces were not bundled: Dela Gothic One already exists; 廻募、源界明朝、瞬きノ明朝、網走明朝、鉄瓶ゴシック、幻ノにじみ明朝、瀞ノグリッチ明朝、源暎ラテゴ could not be retrieved/verified as usable distributable files during this update. 金畫字、廻想体、図電ピッピ、ピグモ00、マキナス4、トガリテ、ユムール and たぬき油性マジック were held back because public redistribution of their font files through this repository had not been established. Webfont permission alone is not treated as authorization for repository redistribution.

The existing three bundled faces and existing font presets are unchanged.

## Additional Japanese Mincho faces

The following seven Regular cuts are bundled in the separate **和文・明朝系（同梱）** menu category. All were obtained from the official distributions listed below and converted to WOFF2 without subsetting; cmap and original names were verified. These are self-hosted, lazy-loaded faces. The OFL texts (or original Oradano README with explicit redistribution terms) are included unchanged.

| Face | Distribution / license | Encoded CJK unified ideographs (U+4E00–9FFF, actual cmap) |
| --- | --- | ---: |
| さわらび明朝 | [Google Fonts source / OFL](https://github.com/google/fonts/tree/main/ofl/sawarabimincho) | 3292 |
| 源様明朝 | [GenYoMin2 JP v2.100 release / OFL](https://github.com/ButTaiwan/genyo-font/releases/tag/v2.100) | 20992 |
| ZENオールド明朝 | [Google Fonts source / OFL](https://github.com/google/fonts/tree/main/ofl/zenoldmincho) | 6682 |
| しっぽり明朝 B1 | [Google Fonts source / OFL](https://github.com/google/fonts/tree/main/ofl/shipporiminchob1) | 13591 |
| Oradano明朝 GSRR | [Author's GSRR 2018 distribution / original redistribution terms](https://www.asahi-net.or.jp/~sd5a-ucd/freefonts/Oradano-Mincho/) | 9044 |
| 源流明朝 | [GenRyuMin2 JP v2.100 release / OFL](https://github.com/ButTaiwan/genryu-font/releases/tag/v2.100) | 20992 |
| ひな明朝 | [Google Fonts source / OFL](https://github.com/google/fonts/tree/main/ofl/hinamincho) | 6685 |

GenYo and GenRyu use the Japanese JP editions, not TW/TC editions. Oradano is the author's GSRR edition. Counts are mapped codepoints in the basic CJK block, not counts of distinct glyphs or total coverage. Some entries may use fallback for characters outside their coverage. Conversion preserves every source cmap mapping.
