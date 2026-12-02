# Money Encode daily video — production runbook

This is what the daily scheduled run does, start to finish. It produces one faceless **business breakdown** for the
**Money Encode** channel ("Money Encodee", channel ID `UC_4MlW0Gh4XhvooLjLZCigA`), voiced in the owner's own
**Sarvam AI cloned voice**, uploads it private and **schedules it to go public at 2:00 PM ET** (YouTube `publishAt`).
**Read first:** `state/lessons.md` rule 4 and the "follow the payment" spine in step 3. Our only hit
(DjbxaXK8hcw, 6.2K) followed one $29.99 payment through a business; every video now does that for a different
business most Americans pay (NOT car-only — owner, Dec 1 2026). Ranked topics: `state/topic_queue.json`; research
behind them: `research/2026-12-01/` and the doc "Money Encodee — Topic List & Research".

Budget: ~2.5–3 h of work (render alone ~25 min). Work unattended: never stop to ask; if a step cannot be done to
the quality bar, do not upload, and tell the owner why (step 16).

## 0. Setup (fresh workspace)
1. `add_repo` owner `rounieee76`, repo `yt-uploads`, access `push`; clone to `/home/claude/yt-uploads`.
2. `bash /home/claude/yt-uploads/pipeline/setup.sh` → must end with `SETUP OK`. Everything then lives in `/home/claude/ce`.
3. YouTube via Zapier: app `YouTubeV4CLIAPI`, connection `02f3e4e1-fd66-8f15-b388-4166d847b302`. GET calls use tool
   `youtube_make_api_get_request` (`execute_zapier_read_action`), writes use `youtube_make_api_mutating_request` or
   `youtube_upload_video` (`execute_zapier_write_action`). The workspace itself cannot reach YouTube, Wikimedia, SEC or
   news sites; use WebSearch/WebFetch for research and Zapier for YouTube.

## 1. Pick today's topic (playbook slate first, then outliers)
The owner's instruction (Nov 26, 2026): make the top videos selected in the Storytelling Playbook PDF (section 10,
"The US topic slate"), keep researching outlier videos that are working on YouTube, and keep making that type of
video. It is **not** limited to car businesses; do not default to car topics.

**a. Measure what we already posted (5 min).** For every video in `state/videos.json` from the last 30 days, GET
`videos?part=statistics` and record `views_<date>` in its entry; for videos ≥ 7 days old also record
`views_day7` once. Compare title formats (`title_format`: "price-question", "comeuppance", "curiosity") by day-7
views; note the result in `research/topic.md`. Nov 26 snapshot: comeuppance car videos had 26–32 views after 1–2 days;
the price title "Car Washes Want You on $29.99/Month." is still the best performer (6.2K).

**b. Outlier hunt (every run, ~15 min).** Find videos that beat their own channel by a wide margin:
1. YouTube Data API `search` (Zapier GET) with `type=video`, `order=viewCount`, `publishedAfter` = 60 days ago,
   `regionCode=US`, `relevanceLanguage=en`, `videoDuration=medium` or `long`, for 6–8 of these queries (rotate daily):
   "how * makes money", "why * is everywhere", "the economics of", "is * worth it", "how much does * make",
   "Getting What They Deserve", "what happened to", "the dark side of", "business model explained", "where does the money go",
   plus 2 queries built from the next slate topics (e.g. "dollar general", "costco hot dog", "self storage").
2. For the top 15 results: `videos?part=statistics,snippet,contentDetails` and `channels?part=statistics`.
3. **Outlier** = views ≥ 100K AND views ≥ 3 × the channel's subscriber count (or ≥ 3 × the channel's median of its last
   15 uploads when you have it). Prefer ≥ 10 min, US consumer-business / money-mechanics subjects we can tell with
   filings and public data (no true crime, no politics, no personality-led formats).
4. Append every outlier to `state/outliers.json` as `{date_found, video_id, channel, title, views, subs, ratio,
   published, topic, format, title_pattern}`. If its subject fits our niche and is not already in the queue or in
   `state/videos.json` (last 90 days), add it to `state/topic_queue.json` with `origin:"outlier"`,
   `status:"candidate"`, a working title in our style, the twist, and the evidence (video id, views, ratio).
5. Also note **title and thumbnail patterns** that recur among outliers (write them in `research/topic.md`; if a
   pattern holds across 3+ outliers, use it).

**b2. New-channel breakouts and title study (every run, ~10 min).** The owner's point: many brand-new channels get
big US views and monetize with only 5–10 videos (Mr. Company: started June 2026, 4 videos, 408K views). Find them and
learn from their titles:
1. From the step-b search results (add 3–4 extra searches on today's rotating queries if needed), fetch
   `channels?part=snippet,statistics` for every channel. **New breakout** = channel `publishedAt` ≤ 180 days ago AND
   `videoCount` ≤ 15 AND `viewCount` ≥ 100K (or one video ≥ 100K). US/English business, money or consumer-brand content.
2. For each new breakout, list its uploads (`playlistItems` on its uploads playlist) and get every video's views and
   title. Note which titles hit and which flopped on the same channel (like Mr. Company: "How Krispy Kreme Destroyed
   Itself (Again)" 6.3K vs "Wendy's Is (Finally) Getting What They Deserve…" 235K). Same channel, different title =
   the cleanest evidence there is.
3. If Claude in Chrome tools are available, open the channel's Videos tab (youtube.com/@handle/videos), take one
   screenshot, and describe the thumbnail style (background, subject, text words, colour, underline/arrows).
4. Append each channel to `state/new_channels.json` (`{date_found, channel_id, handle, title, created, videos,
   total_views, subs, best_video:{title,views}, worst_video:{title,views}, title_patterns, thumbnail_style}`); skip ones
   already logged unless their numbers changed a lot.
5. Update `state/title_patterns.md`: one line per pattern with its formula, 2–4 real examples with views and dates, and
   how many channels use it; mark patterns as **rising** (new examples in the last 14 days with high views) or
   **fading** (recent examples flopping). Keep it short (≤ 40 patterns); merge duplicates. Also record our own results
   by pattern from step a.
6. Note: whether a channel is monetized is not visible in the API; do not claim it. Views, subs, dates and titles are.

**c. Choose today's topic.**
- Take the **lowest `rank` item with `status` "next", then "retest", then "queue"** in `state/topic_queue.json`
  (ranked Dec 1 2026 from the playbook + outliers + comments). Skip "check-facts" items until the facts check out,
  and "research" items until the daily review task has found a second outlier for them.
- A new outlier topic from step b may go first only if it fits the format (one payment most Americans make, followed
  dollar by dollar) AND has ≥ 3x its channel median AND repeated demand in comments on 2+ channels.
- Mix businesses: at most 2 car-related videos in any 7 days. Never repeat a subject from the last 30 days.
- Title: default = the **paradox family with the price** ("Car Washes Want You on $29.99/Month.", "Costco Wants Your
  $65, Not Your Groceries", "Why Gas Stations Barely Make Money on Gas"): median 10x its channel, 6 of 8 ≥ 3x
  (research/2026-12-01). Never copy an existing outlier's exact title on the same topic (8 buffet copies flopped).
  Comeuppance only for a household brand with a verified, dated fall. ≤ 60 characters, honest.
- Mark the item `status:"in_progress"`; after upload `status:"done"` + `video_id`; on failure set it back.
- Record `origin`, `title_format`, `payment` in the `state/videos.json` entry; write the decision to `research/topic.md`.

## 2. Research and fact-check
WebSearch + WebFetch; prefer primary sources (SEC filings, company releases, court dockets, regulator releases).
Write `research/claims.md` like the example: every claim, status (V verified / E our estimate), source. Drop anything
you cannot verify. Lawsuits are **allegations** and must be said so. Estimates are labelled on screen and in the
description. Copyright: never reproduce more than a short exact quote from any source.

## 3. Script → `script/narration.json`
First read `state/lessons.md` and apply every rule in it (they come from our own retention data).
Same JSON structure as the examples (sections → paragraphs → sentences; section `id` + `chapter`). **1,300–1,900
words (8–12 min)**: the hit was 9:04.

**Follow-the-payment spine (default; copied from the hit DjbxaXK8hcw, chapters in its description):**
1. *0:00 cold open* — the scale in one line ("Every single month, 2.3 million people pay one company…"), the price,
   and the shock number: what the company actually keeps from it. Then put the viewer in the scene (the screen, the
   receipt, the card) in present tense, and the flip: "It feels like you're beating the system. You're not. You ARE
   the system." Then the promise list: where the rest of the money goes + the twist teaser. **The first 15 s must
   restate the title's promise with its price on screen** (the hit lost 43% by 0:55). No logo before the promise.
2. *How it became this business* — one founder/company, present tense, the mechanism that changed the math.
3. *The viewer's paradox* — the one number the business really cares about (visits, refills, cancellations); one
   honest admission ("we tried to find the real number…").
4. *Follow one payment* — split the price into 3–5 labelled slices from the latest 10-K / earnings / trade data, with
   assumptions out loud ("a rough model; treat every slice as an estimate"); plant "remember that number".
5. *The twist* — who really wins (landlord, private equity, the membership, the float, the data).
6. *Payoff* — recap every slice on the price, answer "is it worth it for you?", then "Next time…" teasing the next
   queue topic.
Rules: median sentence 10–13 words; ≤ 1 viewer question per 2 min; numbers tied to a picture; US English and units.
Write money as **digits with $** ("$29.99", "$1.05 billion", "79%"): `voice.py` turns them into natural speech.

**Delivery direction (required — the owner's Sarvam voice has no emotion controls, so we direct it):**
`pipeline/tools/direct.py` performs this markup; captions show the words without it.
- `[slow]` hook lines and reveals · `[calm]` setup/explanations · `[fast]` quick asides · `[soft]` the quiet beat
  before or after a twist ("You're not.") · `[punch]` confident punchlines and section endings. One tag per sentence,
  at its start; untagged sentences read at normal pace. Vary it: never the same tag on more than 3 sentences in a row.
- `|` a short beat (lists, "a screen asks: | $15 for one wash, | or…"); `...` or `||` a long pause before every
  reveal number ("the company keeps about || *$3*."). 2–5 long pauses per minute, never two in one sentence.
- `*word*` stress: only the reveal word/number or the contrast word ("You *are* the system"). A stressed phrase that
  follows a pause gets full stress; stress inside a phrase leans the whole phrase. ≤ 1 stress per sentence.
- Sentences ≤ 1,000 characters (Sarvam's limit; ours are far shorter).
Comeuppance spine (only when that title is used): dated cold open → paradox line → promise → glory days → how the
money works → falls → the other side → verdict → "Next on Money Encode".

## 4. Voice (owner's Sarvam AI voice, via the GitHub Action `sarvam-voice`)
The workspace cannot reach api.sarvam.ai; the Action in this repo can (repo secret `SARVAM_API_KEY`; never print or
ask for the key). Voice id `svc-f196aeee-d970-4c31-9628-ff0c2fe591f2`, pace 1.1, `en-IN`.
```
S=<slug>; mkdir -p /home/claude/yt-uploads/projects/$S/script
cp /home/claude/ce/script/narration.json /home/claude/yt-uploads/projects/$S/script/
cd /home/claude/yt-uploads && git add projects/$S && git commit -qm "voice $S" && git pull -q --rebase && git push -q
old=$(git ls-remote origin refs/heads/vo/$S | cut -f1)   # then poll every 30 s (max 20 min) until it changes
git fetch -q origin +refs/heads/vo/$S:refs/remotes/origin/vo/$S
git show origin/vo/$S:projects/$S/sarvam_log.txt | tail -3       # must end "DONE …", not "FAILED"
for f in $(git ls-tree -r --name-only origin/vo/$S projects/$S/work/vo); do r=${f#projects/$S/work/vo/}; mkdir -p /home/claude/ce/work/vo/$(dirname $r); git show origin/vo/$S:$f > /home/claude/ce/work/vo/$r; done
cd /home/claude/ce && VOICE=svc-f196aeee-d970-4c31-9628-ff0c2fe591f2 tools/venv/bin/python tools/voice.py
```
Any change to a sentence's text or markup after this needs the Action again (it only re-voices changed phrases).
If the log says FAILED (quota 402, key 403) or no branch appears in 20 min: do **not** fall back to another voice;
stop, set the topic back to "next", and tell the owner exactly what failed.

## 5. Scenes → `/home/claude/ce/tools/scenes.mjs`
Copy the example's structure and components from `tools/lib.mjs` (text, count, doc, headline, person, usmap, kiosk,
car, tunnel, bars, cardStack, stamp, chip, chapter cards). Each scene starts on a phrase (`Q('…')`) and every beat is
cued to a phrase. Per-video palette from the subject; lime for money; red for losses.
- `doc()` and `headline()` show **exact** short quotes / real headlines only, with issuer/outlet and date; never fake a
  headline in a real outlet's look. Paraphrase = say "(paraphrased)". Every factual scene has a `src:` line.
- No real photos are reachable here: people get a name-and-title card (`person()`).
- Pacing: something new every 2–4 s (1–2 s in the first minute); no scene > ~14 s without new beats; **no empty
  start** — the first element must appear at the scene's own cue phrase.
- `cd tools && node build.mjs` → must print `missing cues 0`. Then `node stills.mjs 0.97` and **Read every**
  `work/stills/sheet_*.jpg`; fix text off the edge, overlaps (stamps over dates, labels over bars), the corner mark.

## 6. Render
`node capture.mjs 0 K` and `node capture.mjs K+1 N-1` in two background processes (`nohup … &`), K = N/2; ~15 fps
each; poll `ls scenes/*.mp4 | wc -l`. Re-runs skip unchanged scenes (hash).

## 7. Audio
- `script/sfx_cues.json`: list of `[phrase, sound_id, offset_s]` (see example; `"__STING__"` = logo sting). Sounds from
  `/home/claude/dl/sfx-kit/catalogue.md` (SFX Kit by Wyzowl, CC0). One signature sound per scene, chapter cards get
  `whoosh-medium-medium` + `boom-hit-soft` (+0.3 s), counts get `data-countup-*`, documents `foley-paper-slide` +
  `writing-highlighter`, money `money-register`/`money-coin-drop`, stamps `impact-heavy-firm`.
  `tools/venv/bin/python tools/sfx.py` (every effect peaks at −11 dBFS).
- `MUSIC_SWITCH_SECTION=<third section id> tools/venv/bin/python tools/music2.py` (Tanner Helland, CC BY 4.0:
  "Surreptitious" then "Syntheticity"; you may pick other tracks from `/home/claude/dl/free-music/mp3` with MUSIC_A/MUSIC_B,
  preferring piano/marimba/bass/soft strings, no distorted guitar).
- `tools/mix.sh` → about −14 LUFS; music ~20 dB under the voice and ducked.

## 8. Finish and check
`tools/finish.sh "<Title_With_Underscores>"` → `out/<name>.mp4`, black/freeze check, `work/final_check/time_*.jpg`.
Read **all** time sheets; fix and re-render only changed scenes, then `tools/finish.sh` again. The file must be
**< 95 MB** (GitHub limit); if bigger, re-encode video with `-crf 22`.

## 9. Thumbnail (our winning style — see state/packaging_baseline.md)
Data (Studio, Nov 2026): dark/saturated photo + big question/claim thumbnails got 3.9–4.3% CTR on thousands of
impressions; the light-gray minimal style got 2.2% on dealerships. Default = **photoreal, high-contrast scene that
shows the story + 2–4 huge words** (white, thick black outline, ALL CAPS, one word/number in a red box). Text must
add a hook the title does not say (title = the topic, thumbnail = the twist). No real logos, no faces of real people.
1. **Preferred — ChatGPT in the owner's Chrome** (only if `mcp__claude-in-chrome__*` tools are present and respond):
   load the chrome-browser skill; use the owner's "Rounit Main" profile: `select_browser` deviceId
   `ea97dc27-10ac-40c3-a84d-cdf229087593` (owner's request, Nov 27 2026); if it is not connected use "Browser 1 (macOS)"
   `f12d6f9c-d4c0-43a7-9562-90df22077005`, else the fallback below; new tab → `https://chatgpt.com/`; send:
   > Create an image: a 16:9 YouTube thumbnail, 1280x720, photorealistic, high contrast, saturated, cinematic
   > lighting. Scene: <ONE CONCRETE SCENE THAT SHOWS THE STORY, foreground object + background>. Big bold text across
   > the top-left in white with a thick black outline, all caps: "<2-4 WORDS>". The word <WORD> has a red highlight box
   > behind it. No logos, no brand names, no people's faces, no other text. Keep the text large and readable on a phone.
   Proven examples: "NOT THE CAR" (loan contract with circled APR in a dealer office), "PLEASE STAY HOME" (empty gym +
   purple "$22/mo" card), "523 STORES GONE" (parts store with STORE CLOSING banner), "WHO GETS THE REST?" (car wash).
   Wait ~30–60 s, check spelling (regenerate once if wrong), click the image to open the viewer, move the mouse off it
   (`hover` at the bottom-right corner), `zoom` region [222,52,1248,630] with `save_to_disk: true` and `scale: 1`
   (check the region matches the image in a screenshot first), crop to 16:9 and resize to 1280×720 with PIL →
   `out/thumbnail.jpg`. Close the tab. Free ChatGPT allows a few images a day: one per video.
2. **Fallback:** `tools/venv/bin/python tools/thumb_mc.py --text "<PHRASE>" --underline "<WORD>" --object <png> --out out/thumbnail.jpg`
   (crop the object PNG to its bounding box so it fills the frame).
Read the thumbnail at 320×180 before using it.

## 10. Title and description
Title: pick from `state/title_patterns.md` by measured results, not habit. Our only hit anchored a price the viewer pays
("Car Washes Want You on $29.99/Month."); our three comeuppance titles got 398–834 impressions. Prefer a price/number
anchor the viewer recognises; use the comeuppance formula only for household brands with a verified fall. ≤ 60
characters, honest to the video's facts. Description (≤ 4,800 bytes, no `<` `>`):
cold-open facts as prose; "So what really happened?" line; chapters (from `work/timeline.json` section starts, first
at 0:00); sources with links; `Music: "Surreptitious" and "Syntheticity" by Tanner Helland, licensed under CC BY 4.0 -
https://github.com/tannerhelland/free-music` (adjust track names); `Sound effects: SFX Kit by Wyzowl (CC0) -
https://github.com/wyzowl/sfx-kit`; allegations/estimates/not-advice line; a comment question; 3 hashtags.

## 11. Stage files on GitHub (orphan branch `stage`, force-pushed, cleared after upload)
Branch deletion is blocked by the proxy, so always reuse the branch `stage` (force-push) and clear it in step 13.
```
cd /home/claude/yt-uploads && git branch -D stage 2>/dev/null; git checkout -q --orphan stage && git rm -rqf . && mkdir v
cp /home/claude/ce/out/<name>.mp4 v/video.mp4 && cp /home/claude/ce/out/thumbnail.jpg v/thumbnail.jpg
git add v && git commit -qm "stage" && git push -qf origin stage && git checkout -q main
```
URLs: `https://raw.githubusercontent.com/rounieee76/yt-uploads/stage/v/video.mp4` and `…/v/thumbnail.jpg`
(check both return 200 with curl -I).

## 12. Upload (private) and schedule
`youtube_upload_video` with: title, description, `video` and `thumbnail` = the raw URLs, `privacy_status: private`,
`category_id: "27"`, 8–12 tags, `made_for_kids: "false"`, `notify_subscribers: "true"`, `default_language: "en"`,
`default_audio_language: "en"`, `license: "youtube"`. Keep the returned video `id`.
Then schedule it: `publishAt` = the next **2:00 PM America/New_York** that is ≥ 2 h away and not used by another video in
`state/videos.json` (EST = UTC−5 until 2027-03-14, then UTC−4). PUT `https://www.googleapis.com/youtube/v3/videos`
(tool `youtube_make_api_mutating_request`, `querystring {"part":"status"}`) with body
`{"id":"<id>","status":{"privacyStatus":"private","publishAt":"<UTC ISO>","selfDeclaredMadeForKids":false,"embeddable":true,"license":"youtube","publicStatsViewable":true}}`;
GET it back and confirm `publishAt` and the custom thumbnail.

## 13. Clean up
Overwrite the branch with a placeholder so the files leave the repo (deleting is blocked):
`git checkout -q --orphan clr && git rm -rqf . ; echo staging > STAGE.md && git add STAGE.md && git commit -qm clear && git push -qf origin clr:stage && git checkout -q -f main && git branch -D clr`

## 14. Record state (main branch)
Write `state/latest.json` = `{"date","video_id","title","topic","category","origin","title_format","publish_at":"<UTC>","status":"scheduled"}` and
append the same object to `state/videos.json`; update `state/topic_queue.json` and `state/outliers.json`. Copy `script/narration.json`, `script/sfx_cues.json`,
`research/claims.md`, `research/topic.md`, `tools/scenes.mjs` into `pipeline/examples/<date>-<slug>/` so the next run
can learn from it. Commit and push main.

## 15. Quality bar (do not upload if any fails)
missing cues 0 · all stills and time sheets read and clean · no claim without a source · allegations labelled ·
estimates labelled · no other people's clips, no logos as images, no fake headlines · −14 LUFS ±1, no black/freeze ·
file < 95 MB · thumbnail text spelled correctly.

## 16. Tell the owner
Send one short message (SendUserMessage; PushNotification if available): the video link, title, why this topic
(one line with the data), and "It goes public at 2 PM ET (12:30 AM IST). To stop it, set it to Unlisted or Draft in
YouTube Studio before then." Send the thumbnail with SendUserFile. If you did not upload, say exactly what failed.

---
## Publish (no separate task any more)
Videos are scheduled with `publishAt` in step 12, so YouTube publishes them itself at 2 PM ET.

---
## Review, research & re-package task (separate schedule, ~1:41 AM ET = 12:11 PM IST daily, before the production run)
Goal: raise CTR and reach of videos already out. Clone the repo (or `git pull`). Push with `git pull --rebase` first (the production task also writes state files).
1. **Measure.** For every public video ≤ 45 days old:
   - Studio (best — has impressions and CTR): if Claude in Chrome responds, open
     `https://studio.youtube.com/channel/UC_4MlW0Gh4XhvooLjLZCigA/analytics/tab-content/period-default/explore?entity_type=CHANNEL&entity_id=UC_4MlW0Gh4XhvooLjLZCigA&time_period=4_weeks&explore_type=TABLE_AND_CHART&metric=VIDEO_THUMBNAIL_IMPRESSIONS&granularity=DAY&t_metrics=VIDEO_THUMBNAIL_IMPRESSIONS&t_metrics=VIDEO_THUMBNAIL_IMPRESSIONS_VTR&t_metrics=VIEWS&t_metrics=AVERAGE_WATCH_TIME&dimension=VIDEO&o_column=VIDEO_THUMBNAIL_IMPRESSIONS&o_direction=ANALYTICS_ORDER_DIRECTION_DESC`,
     screenshot the table (page text is empty — read the screenshot) and record impressions, CTR, views, avg duration.
     For a video's last 48 h use its own page `https://studio.youtube.com/video/<id>/analytics/tab-reach_viewers/period-default`.
   - API (always): Data API `videos?part=snippet,statistics,contentDetails` for views/thumbnail; Analytics API
     (`ids=channel==MINE`, lags ~2 days): `views,averageViewPercentage,subscribersGained` by `video`;
     `insightTrafficSourceType` by video (`SUBSCRIBER` = Browse/home feed, `RELATED_VIDEO` = Suggested);
     `audienceWatchRatio,relativeRetentionPerformance` by `elapsedVideoTimeRatio` with `filters=video==<id>;audienceType==ORGANIC`.
     Impressions/CTR are NOT in the API (400) and the Reporting API is disabled (403) — use Studio for those.
2. **Diagnose** each video (write one line per video in the owner message):
   - impressions < 1,000 after 48 h → reach problem: topic/title not getting tested → change TITLE first.
   - impressions ≥ 1,000 and CTR < 4% → packaging problem → change THUMBNAIL (then title on the next round).
   - CTR ≥ 4% but views stalled and avg view % < 35% or >35% lost in first 10% → story problem: leave packaging,
     add a lesson to `state/lessons.md` (what the first 60 s did, what to change in future scripts).
   - Views still rising day over day → change nothing.
3. **Change** (at most 2 videos per day): title via PUT `videos?part=snippet` (through Zapier, put `part=snippet` in `querystring`, not in the URL — the URL form returns 400 unexpectedPart) with the full snippet (title,
   categoryId "27", the same description, tags, defaultLanguage, defaultAudioLanguage) — a missing description is
   wiped, so always send it; thumbnail via step 9 (ChatGPT, else thumb_mc.py), staged per step 11, set with
   `youtube_update_video_thumbnail`, branch cleared per step 13.
   Guardrails: ≥ 48 h after publish; ≥ 72 h since the last change to that video; one variable per change unless the
   video had no custom thumbnail; ≤ 3 changes per video, then stop and log it as a story lesson; titles stay honest to
   the video (no claims it does not prove); never touch a video whose views are rising; never change the hit
   (DjbxaXK8hcw) unless its views are flat for 7 days, and then only the thumbnail.
4. **Log** each change in `state/experiments.json` (id, video_id, changed_at, change, before{title/thumbnail,
   impressions, ctr, views}, after, hypothesis, check_after = +72 h, result null). On each run, fill `result` for
   experiments past `check_after`: CTR and impressions/day after vs before, verdict win/loss/flat. Add wins and losses
   to `state/title_patterns.md` (titles) and the "thumbnail rules" list in `state/packaging_baseline.md`; add story
   lessons to `state/lessons.md`. The production task reads these files in step 1 and step 3.
5. **Research for the queue (Jake Trinder's method, research/2026-12-01/jake_trinder_talk*.txt).**
   - Comments: read the top 40 comments (`commentThreads`, order relevance) on our videos from the last 14 days and on
     the 3 newest outliers in `state/outliers.json`. Log repeated asks in `research/comments.md` (ask, video, likes).
     A comment counts as demand only when the same ask appears on 2+ channels AND an outlier (≥ 3x its channel
     median) backs the topic — never a single comment.
   - Outliers: run 4–6 searches from the seed list (business-breakdown phrases like "how * makes money", "why * don't
     care how much", "want you to", "where does your * go", plus everyday payments: subscriptions, memberships, fees,
     fast food, groceries, gas, insurance, phone, streaming, rent, delivery). Score uploads against their own channel
     median; throw out paid-looking views (huge views, very few comments/likes); log flops of a format too.
   - Re-rank `state/topic_queue.json`: add a candidate only if it fits the format (one payment most Americans make,
     followed dollar by dollar), with its evidence; move "research" items to "queue" once a second outlier backs them.
6. Commit and push main; message the owner: one line per video (impr · CTR · views · diagnosis), changes made,
   experiment results.
