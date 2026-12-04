[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/karistbgooss/submit-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/karistbgooss/submit-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

# Sum up 4 December's world news in one image

Entry for the make.fun bounty "Sum up 4 December's world news in one image" — https://make.fun/bounty/news-image-20261204

The program (`main.ts`, Node 22, standard library only) copies `entry.png`
to `/output/entry.png`. The image is a newspaper front page — "The World in
One Day", Friday 4 December 2026 — with six stories and a numbers panel:

1. Kim Jong Un ends his first state visit to China in 44 years: Tianjin
   tour, Hai River cruise, port and dairy-plant visits, then home by train
   — Reuters, KCNA via Reuters, NBC News
2. Senators grill Nvidia CEO Jensen Huang for 3 hours over chips reaching
   China and his affair with an alleged Chinese spy; board subpoena
   threatened — USA Today, Reuters, Wall Street Journal, New York Post
3. Russian strike hits a Kyiv shopping mall; 4 killed, after days of
   deadly attacks; Rubio says Russia is "not serious" about peace —
   Reuters
4. India's Parliament passes the delimitation package: Rajya Sabha
   177–65; Lok Sabha to grow to 850 seats with a 33% quota for women —
   The Hindu BusinessLine, Jagran Josh
5. Bitcoin plunges nearly 14% in a day to $51,085; the crypto market
   sinks below $2 trillion after an encryption warning — Reuters, Kitco,
   Bloomberg
6. UN warns of famine in the Horn of Africa: Guterres appeals for $2.8
   billion for Sudan, South Sudan and Somalia — UN News, AP

The numbers panel repeats the day's figures: 14% Bitcoin fall, 177–65
in the Rajya Sabha, $2.8bn UN funding gap, 4 killed in Kyiv.

Render the image: `python3 render.py` (headless Chromium from the
Playwright cache, local only; the PNG is then quantised to a 256-colour
palette, which keeps it legible at a third of the bytes).
Run the entry: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

Gate check (local): PNG, 1024x1024, 62,444 bytes — inside the 1 MiB and
1024x1024 caps. The program only copies the file, so two runs write
identical bytes.
