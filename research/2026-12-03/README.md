# Daily review research — 2026-12-03 (Jake Trinder method: depth-first, multipliers vs own median, flops logged)
Searches (Data API, US/en, published after Aug 1 2026, order=viewCount, medium length): "how doordash makes money where does your delivery money go",
"how storage units make money business", "how McDonald's makes money value meal $5", "how coffee shops make money latte starbucks business",
"how banks make money overdraft fee credit card interest explained", "how laundromats vending machines make money owner keeps" (6 searches, 88 hits' stats),
plus 2 topic checks for the queue: "Texas Roadhouse free rolls how it makes money", "Dollar General how it makes money".
Depth-first on 4 channels (`python3 -I analyze.py` → scored.json):
- Barry Explains (Jul 2026, 2.1K subs): median 2,792 · middle half 1,148-8,214 · 10 of 42 ≥3x. Ladder titles ("Trap You at Every Level ($low to $high)") median 3,318.
  Its EVERYDAY-BILL topics (banks, insurance, hospitals, power, payday, gyms, landlords, credit cards, fast food, pizza, coffee, supermarkets) median 815 = 0.3x;
  leisure/indulgence topics (cruise 166x, buffet 20x/11x, hotels 15x, steakhouses 7.9x, private islands 6.7x, timeshares 5.1x) carry the channel.
- MarginExplained (537 subs): median 1,057 · middle half 579-9,358 · 6 of 15 ≥3x (free bread 41x, mattress stores 32x, Golden Corral 13x, AYCE sushi 8.9x, cars rot 7.3x, coffee shops 3.9x). Buc-ee's gas 0.5x.
- Swaypreneur (110 subs): median 115 · middle half 68-194 · 2 of 21 ≥3x (self-storage 171x, gas stations 25x); its car wash / mattress / buffet / movie copies 1.0-2.1x.
- Behind the Bill (created Nov 15 2026, 3.3K subs from Shorts): 4 long videos, median 2,803; "$400 Car Part, $1,000 Repair Bill" 8,072 has 20 likes / 2 comments → paid-looking, discarded; DoorDash 0.6x, $15 burger 0.1x.
Paid-looking, discarded: Money IQ laundromat/vending 6,856 views, 17 likes, 0 comments; Behind the Bill car part (above).
Flops by search cluster (data.py FLOPS): DoorDash "where your money goes" 8 videos 5-1,656; McDonald's landlord/"not the burger" 10 videos 3-749;
Starbucks explainers 12 videos 118-1,523; banks 15 videos 39-513; laundromat/vending "owner keeps" 13 videos 1-330 (incl. our exact title format "A Laundromat Makes $300K a Year. How Much Does the Owner Keep?" 330).
Topic checks: Texas Roadhouse free-rolls angle — 3 copies since Oct, 1.2-1.4K each (medians not pulled) → research only.
Dollar General — audience is large and angry right now: Steve Lehto "Feds Sue Dollar General Over Pricing Concerns" 160K / 916 comments (Oct 31),
TheStoryStartsHere "Inside a Hidden AI Dollar General" 594K, Economic Ninja "DG CEO dire warning" 50K. FTC + 20 states sued DG over register overcharges (Fortune, Oct 28 2026).
Watch (too young to score, re-check Dec 5): Business Decoded "Why Stores WANT You to Buy $5 Cooked Chicken" 1,686 at 12 h (median 6,912); Boss Talks Money "How Do $2 Coffee Carts Survive in Manhattan" 861 at 8 h (median 3,574).
