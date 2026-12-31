#  Guess-the-Song Party

A multiplayer guess-the-song game. Listen to a short preview clip and race your friends to name the song.

**Play online:** https://yenchen-h.github.io/guess-song/

## Credits and inspiration

This project is based on the original design and game structure of **耳熟能詳 · 華語金曲猜歌王** ([songla.codegi.org](https://songla.codegi.org/)). The game modes, scope tabs, answer types, settings, and battle-room flow all follow songla's original concept. All credit for that concept belongs to its creator.

This version does three things:

- **Expands the song bank** to about 5,100 songs (Mandarin, Taiwanese, Cantonese, English, Korean, and Japanese), including my own playlists.
- Uses its own visual design (a record-shop theme).
- Runs multiplayer on its own Firebase database.

It is a personal, non-commercial project for playing with friends. If you enjoy it, please visit and support the original at [songla.codegi.org](https://songla.codegi.org/).

## Game modes

| Mode | How it works |
|---|---|
| Classic | 10 songs; the faster you answer, the more points you get |
| Survival | 3 lives; a wrong answer costs one. The clip starts at 10 s and gets 1 s shorter each round (minimum 2 s) |
| Levels | 10 levels of 5 songs each. Level 1 needs 2,400 points, and each level after that needs 200 more |
| Daily challenge | The same 5 songs for everyone each day. Your first score goes on the daily leaderboard |
| Battle with friends | Create a room and share the link, then everyone answers on their own phone. One device can also be the "host screen" on a TV |
| 即時搶答 (Live Buzz-in) | Opens the separate `host/` page for playing face to face |

## 即時搶答 (Live Buzz-in, in person)

`host/` is a separate page for playing face to face: https://yenchen-h.github.io/guess-song/host/

One person hosts from their phone, ideally connected to a speaker. They play the 30-second preview, pause it when someone raises a hand, then resume or move on to the next song. Songs can be drawn at random from a scope (language, artist, theme, decade) or picked by name. The search box also searches Apple Music directly, so songs outside the bank can be played too. It needs no room and no Firebase, and it reads the same `songs.js`.

## Settings

- **Song scope**, multi-select: by language or by artist. Each chip shows how many songs it covers.
- **Answer type**: multiple choice, typing (×1.6 points), or guess the movie or drama from its theme song.
- **More**:
  - clip start (from the beginning or a random part)
  - difficulty = clip length (5 / 3 / 1.5 s)
  - 4, 6, or 9 options
  - time limit per round
  - year range slider with quick picks
  - number of rounds in battle
- **Fair rotation**: songs that have been played less often are drawn first, and recently played songs go to the back.
- **Extras**:
  - Apple Music link for every song
  - sound effects and countdown beeps
  - combo multiplier
  - speed rounds
  - lifelines (cut half, extend time, skip)
  - share a result image or a settings link

## How it works

The game is two files:

- `index.html`: the app and its UI
- `songs.js`: the song bank, one line per song

**Audio**: each round looks up the official 30-second preview from the Apple iTunes Search API. No audio is downloaded or stored. If a song has no preview, the game moves on to the next song.

**Multiplayer**: uses Firebase Realtime Database. Each room lives at `rooms/<code>`. The host's browser draws the songs and writes the current round, and every player's browser syncs in real time.

## Maintaining the song list

Each line in `songs.js` has this format:

```
title[/alias]|artist[/alias]|year|lang|tags|source
```

- **Languages**: `zh` Mandarin, `tw` Taiwanese, `yue` Cantonese, `en` English, `jp` Japanese, `kr` Korean, `ot` other.
- **Aliases** (simplified Chinese, English names) go after `/`.
- **Tags** are comma-separated, for example `tiktok`, `ktv`, `ost`, `sad`, `party`, `rock`, or `rap`.
- **Source** has the form `電影:片名` or `台劇:劇名`. It is used by the guess-the-drama mode.
- **To disable a line** without deleting it, start it with `#`. Section headers start with `# ----`.
- **Blocks**: `MAIN_SONGS` holds the main bank. `MORE_SONGS` holds less-known songs, which are only drawn when "all songs" is selected. (`MY_SONGS` and `EXTRA_SONGS` are kept empty since 12/30a.)

Bulk edits are done with an Excel sheet that has dropdowns and a duplicate check, where a duplicate means the same title **and** artist. The sheet is then imported into `songs.js`.

## Hosting your own copy

1. Create a Firebase project with a Realtime Database (asia-southeast1 is a good region), then set these rules:

   ```json
   {
     "rules": {
       "rooms":   { "$room": { ".read": true, ".write": true } },
       "daily":   { "$date": { ".read": true, "$uid": { ".write": true } } },
       "reports": { "$id":   { ".write": "!data.exists()" } }
     }
   }
   ```

2. In `index.html`, set `FIREBASE_CONFIG.databaseURL` to your database URL. If you leave it empty, the game runs in local test mode, where multiple tabs in one browser simulate players.
3. Put `index.html` and `songs.js` on any static host, such as GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Known limitations

- The `rooms` rules are open, which is fine for friends but not for public competitions.
- Some school or office networks block Apple's music service. If that happens, try mobile data.
- A phone that is locked, or that switches to another app, stays marked "answering" until the network notices it went offline. Until then, the round waits for the timer.

## Changelog

The footer of the site shows the version label, for example `12/18u`. If you see an older label, GitHub Pages is still serving a cached copy; wait about 10 minutes and refresh.

### 2026-12-31
- **12/31b**: Simple accounts (nickname + 4-digit PIN) on the "我的成績" page: scores, play history and which songs you've heard sync to Firebase, so they follow you across phones and browsers (including LINE's in-app browser). New leaderboard of logged-in players (classic best, survival, total correct). Needs new Firebase rules for `names`, `acct` and `board`.
- **12/31c**: Home page now shows a top-5 leaderboard card (classic / survival / total correct, with a link to the full board) and a green "N 人在線上" badge counting everyone who has the site open (Firebase `online/<uid>`, removed on disconnect; needs an `online` rule).
- **12/31d**: New private `add/` page for the maintainer: paste an Apple Music or YouTube link (or type a name), it looks the song up on iTunes, and one tap adds it to Firebase `songadd/`. The game merges these songs into the bank on load (skipping ones already in songs.js). Writes need a secret that only lives in the Firebase rules, so players can't add songs. On iPhone a Shortcut in the share sheet opens `add/?u=<link>`.
- **12/31e**: New site-wide palette "奶油藍紅" (cream #FFFDF7, navy #17335A, coral-red #F15A43, lime #D5F36C; from the maintainer's huebook library) applied to the game, `add/` and `host/`. The add page can now update songs already in the bank: it pre-fills their current language/section/tags and saves an override that the game applies on load.
- **12/31f**: Add page search returns up to 100 results (duplicate versions merged), shows 30 at a time with a "show more" button, marks songs already in the bank, and can hide them.
- **12/31a**: Games no longer drop back to the start screen mid-game: when Apple's music search fails or rate-limits, the game waits and retries instead of returning everyone to the lobby, and if it still can't continue it ends the round with scores kept. Songs with no preview are remembered and skipped, and each lookup queries fewer regions. A solo game reloaded by the phone (common on iPhone) resumes where it was, and a battle player whose page reopens goes straight back into the room. Opening the site inside LINE/Facebook/Instagram shows a link to open it in Safari or Chrome, since in-app browsers often forget play history.

### 2026-12-30
- **12/30b**: Imported the owner's edited song-list Excel: removed 244 songs, moved 76 songs into the main pool and 1 into the extended pool, added 5 songs, fixed 2 years and 1 tag. Bank is now 6,158 songs.
- **12/30a**: The song list now has just two sections, main pool and extended pool: the former "My playlist" (194) and "Recently added" (192) songs were merged into the main pool. The management Excel follows the same two sections.

### 2026-12-28
- **12/28b**: Each answer option shows its small number (1–9) in the bottom-right corner, matching the keyboard shortcuts.
- **12/28a**: Speed rounds now play at least 2 seconds of the clip (was 1), and the banner shows the real clip length.

### 2026-12-26
- **12/26e**: Filled in 2018–2026 year by year from the KKBOX yearly new-release charts (Mandarin and Taiwanese, top 100 each year): added 1,079 songs. Mandarin top 60 and Taiwanese top 30 of each year go to the main pool; the rest go to the extended pool. Songs the owner deleted, mainland releases and live/remix versions were skipped.
- **12/26d**: Added 67 songs released in 2026 from the KKBOX Mandarin yearly new-release chart (as of 2026-12-25); mainland drama themes and live versions were skipped.
- **12/26c**: Re-read the latest version of the same Spotify KTV playlist: added 4 more songs and tagged 2 existing songs as KTV.
- **12/26b**: Compared the owner's Spotify playlist "2026 KTV點播排行" (the first 100 of its 135 tracks were readable): added 17 missing songs, tagged 56 existing songs as KTV, and moved 4 of them from the extended pool to the main pool.
- **12/26a**: Added 22 KTV favourites (Mandarin and Taiwanese) that were missing; most KTV staples of the last 20 years were already in the bank.

### 2026-12-25
- **12/25b**: Answer options now come from the chosen scope first (pick 周杰倫 and all options are his songs; pick Taiwanese and all options are Taiwanese titles). If the scope has fewer than 9 songs, the rest are filled with same-language songs from similar years.
- **12/25a**: Fixed repeats in solo play: when the phone's storage filled up with cached preview links, the play history could not be saved, so songs were drawn as if never played. The cache is now cleared when that happens, and the history remembers the last 1,500 songs instead of 600. Added 31 well-known songs that were missing from the bank.

### 2026-12-24
- **host 12/24e**: The host page keeps a numbered list of the songs played, including songs from outside the bank. Tap one to load it again. The list clears when the page is closed.
- **host 12/24d**: Searching an artist now lists all of their songs: everything in the song bank, plus what Apple Music has across their albums, with duplicates merged. Previously only 10 Apple Music results were shown.
- **12/24b**: The home page now links to 即時搶答 (`host/`) under "跟朋友玩".
- **host 12/24c**: The host page lists every song in the current scope below the filters. Tap one to load it. Songs already played are marked.
- **host 12/24b**: The host page is now called 即時搶答. Its search box also finds songs on Apple Music that are not in the song bank.
- **host 12/24a**: New separate page `host/` for in-person games: the host plays, pauses, and resumes previews on their phone while players raise their hands. The main game is unchanged.
- **12/24a**: "By artist" tab now shows a tag for every artist with 10 or more songs in the bank (104 artists). Removed the "My playlist" tag from "By theme" (the songs stay in the bank).

### 2026-12-23
- **12/23c**: Imported the owner's song-list Excel: added 34 songs (玖壹壹, 美秀集團, 滅火器, 小宇, 陳勢安 and others), removed 66 songs, moved 60 songs into the main pool, fixed 2 years and 2 language labels. Bank is now 5,178 songs.
- **12/23b**: Removed the in-game artist song list again; the artist overview lives only in the maintainer's Excel.
- **12/23a**: "By artist" tab now lists every song of each selected artist (year and language), with songs outside the current scope greyed out. The song-list Excel gained an artist overview sheet, and its existing-song sheet is sorted by artist.

### 2026-12-21
- **12/21a**: Settings redesign (layout inspired by songla):
  - difficulty now sets how long the clip plays: Easy 5 s, Normal 3 s, Hell 1.5 s
  - separate time-limit buttons (5/10/15/20/30 s)
  - option count and battle round count are buttons
  - year range card with a song count and quick picks (1985–now, all, pre-80s, 90s, 2000s, 2010+, last ten years, pre-2000, millennial)
  - ✕ button in every game, including battles, to leave (tap twice)

### 2026-12-19
- **12/19k**: Brought back the "by theme" scope tab and the song-pool setting. The 2,155 less-known songs are back in the extended pool (`MORE_SONGS`). By default only the main pool is drawn; choose "all songs" to include the extended pool.
- **12/19j**: Checked the bank against Wikipedia's list of most-viewed Chinese music videos on YouTube (top 60, all 90M+ views). Added the 7 that were missing (再見公主, 是什麼讓我遇見這樣的你, 剛好遇見你, 愛你 by 陳芳語, 想你的夜, 沒有你陪伴真的好孤單, 過客 by 阿涵).
- **12/19i**: Added 假性愛 (薇薇) and 崴孟三百天禮物 (崴崴孟孟).
- **12/19h**: Reverted the 12/19g timing change (back to 2 s reveal after everyone answers).
- **12/19g**: Shorter gap between songs. The answer shows for 1.2 s after everyone answers (2.5 s if time ran out), and the next song starts after a 1.5 s countdown (3 s for the first song).
- **12/19f**: Share-score screen redesigned (layout inspired by songla): the image now shows a preview with the mode, title, score, right/wrong per round with seconds, stats, and a QR code friends can scan to play with the same settings. The screen has three buttons: share image, download image, and copy text and link. The QR code is drawn with qrcode-generator (MIT, Kazuhiko Arase).
- **12/19e**: "My scores" page (tap your name at the top right) with no login. The phone remembers your nickname and saves every game: overview, personal best, best per mode, and the last 30 games.
- **12/19d**: Every mode (not only battle) moves to the next song automatically 2 s after you answer; the Next button is optional.
- **12/19c**: 十二月的妳 → Taiwanese; added 海島冒險王 (Mandarin) by 滅火器.
- **12/19b**: Added every 拍謝少年 album track (35 songs total) and 18 more 滅火器 songs (26 total, based on their live best-of setlist). Moved 22 Mandarin songs by 美秀集團, 玖壹壹, and 鄭宜農 out of the Taiwanese pool; 3 滅火器 songs relabelled as Mandarin.
- **12/19a**: Added 11 Taiwanese songs from my list (e.g. 我甘願重新愛過, 綿綿無絕期, 講袂出喙的情話, 鹹酸苦汫, 寫一條歌，寫你我爾爾, 別人的); 5 others were already in the bank.
- **12/18u**: Removed the "by theme" scope tab. Any saved theme filter is cleared.
- **12/18t**: Taiwanese songs:
  - fixed 14 songs by 美秀集團, 滅火器, and 拍謝少年 (plus 若月亮沒來) that were labelled as Mandarin
  - added 雨水我問你, 多情兄, 虧欠, 秋風夜雨, and 酒矸倘賣嘸
- **12/18s**: The room creator gets the host role back after closing the page or leaving and coming back. The same phone is recognized, so the score carries over and there is no duplicate player.
- **12/18r**: Battle moves to the next song automatically 2 s after everyone has answered, with no host tap needed. The next preview is prefetched while players answer.
- **12/18q**: Merged the former "extended/cold" pool into the main bank, so all songs can be drawn. Draws are balanced by play count.
- **12/18p**: Added 21 viral TikTok hits and tagged 68 existing songs as `tiktok`.
- **12/18o**: All 玖壹壹 songs (29) are now in the main bank.

### 2026-12-18
- **12/18n**: The reveal after everyone answers is shorter.
- **12/18m**: Fixed a blank lobby with Firebase. Firebase drops empty arrays, which broke the settings summary and the player list.
- **12/18l**: Lobby redesign:
  - room name, editable by the host
  - large centered room code
  - fixed bottom bar with player avatars, count, and the Start button
  - join sound and vibration
  - the invite screen shows who is already in the room
- **12/18k**: Battle updates:
  - the fastest correct answer gets **+200** and a 🥇
  - a table under the options shows who has answered and who is still answering
  - the host is no longer removed when switching to LINE to share; disconnected players are marked offline instead
- **12/18j**: New 60/30/10 palette: linen, navy, and amber.
- **12/18i**: The phone layout fits on one screen.
- Imported my Spotify playlist: 253 songs into `MY_SONGS`, 110 duplicates skipped.
- **12/18h**:
  - speed rounds and "listen longer"
  - lifelines: cut half, extend, skip
  - volume control
  - clip reporting
  - shareable result image
  - ring countdown timer
- **12/18g**:
  - correct and wrong sound effects, plus combo bonus
  - battle reveals the answer only after everyone answers
  - solo mode waits for "next"
  - keyboard shortcuts
  - end screen with a per-round right/wrong row, stats, title, and personal best
- **12/18f**: Apple Music links on the end-screen song list.
- **12/18e**: The Apple Music link sits on the same line as the artist and year.
- **12/18d**: The invite button opens the phone's native share sheet.
- Song bank update from my Excel sheet:
  - removed 37 songs and added 181
  - added 45 popular 2000–2026 Mandarin songs
- **12/18b**:
  - music always stops after answering
  - the lobby shows every player as they join
  - version label in the footer
- The song list moved into `songs.js`, one line per song.
- First release:
  - record-shop design and Firebase multiplayer
  - 9-option answers and countdown beeps
  - survival, levels, and daily challenge modes, plus the TV host screen
  - scope tabs and answer types
  - share-settings link
  - year range slider
  - invite link goes straight to the lobby
  - host-only settings
  - live leaderboard
  - TikTok theme
  - Apple Music link

## Copyright

Audio previews are provided by Apple iTunes. The game only plays the official public 30-second previews. All songs belong to their respective rights holders.
