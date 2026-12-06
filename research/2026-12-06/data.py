# Raw upload views pulled 2026-12-06 ~06:50Z via YouTube Data API (Zapier). Long uploads only (Shorts/<1 min excluded).
# (title, views, published MM-DD, likes, comments)
BD = [  # Business Decoded (UCr1NnI7dwgIqeGJymhKL37A), last 35 long uploads
("Hotels Want You to Fill Up on Free Breakfast",23859,"12-04",104,23),
("Why Stores WANT You to Buy $5 Cooked Chicken",29044,"12-02",178,36),
("How Restaurants Turn a $15 Meal Into a $30 Bill",3518,"11-30",19,2),
("Whole Foods Sells $21 of Food for $6.99. What's the Catch",19540,"11-29",135,7),
("How Costco Sells Expensive Brands So Cheap",6969,"11-28",23,2),
("What Your All-Inclusive Week Really Costs the Resort",2622,"11-27",9,3),
("Why The Cheesecake Factory Gives You Enough Food for Two Meals",52511,"11-25",320,20),
("How Applebee's Turns a Cheap Deal Into a Massive Profit",3803,"11-24",19,1),
("Why Five Guys Gives You So Many Fries",41961,"11-23",176,32),
("Why Chili's Gives You So Much Food for Just $10.99",176888,"11-22",903,113),
("How a $1.50 Pizza Slice Makes No Sense in NYC",9377,"11-21",33,7),
("Red Lobster's Second Bet on Endless Shrimp",2627,"11-19",17,3),
("Why Olive Garden Wants You to Eat Unlimited Pasta",115064,"11-18",730,65),
("How Your Favorite Black Friday Deals Are A Trap",10819,"11-17",33,7),
("What Happened to Panera's Fresh-Baked Bread ?",1311,"11-16",8,1),
("Credit Cards Are Fighting Over You And Paying You to Win",584,"11-14",11,1),
("Why Luxury Watch Dealers Want Your Old Watch",6895,"11-13",9,3),
("TJ Maxx Is Built So You Never Find the Same Thing Twice",2805,"11-11",12,2),
("Why Temu Looks So Much Cheaper Than Amazon",65324,"11-07",378,21),
("How Aldi Stays Cheap by Doing Less Than Other Grocery Stores",11652,"11-02",93,9),
("BUCE EE\"'S Isn't Built for Your Gas Tank",6919,"10-31",27,2),
("How $1 Return Stores Actually Make Money",19375,"10-29",78,7),
("Why Little Caesars Can Sell Pizza So Cheap",94427,"10-28",407,58),
("Who Really Pays for Costco's Free Samples? Not Costco",4306,"10-26",8,2),
("Why This Vegas Casino Is Happy to Lose Money on Its Buffet",3138,"10-23",20,2),
("Why Stores Make More Money When You Buy the Cheaper Brand",16253,"10-16",107,12),
("Why Your Steak Costs So Much - And Who Actually Makes the Money",6452,"10-15",60,10),
("Why Buffets Don't Care How Much You Eat",1992779,"10-13",11468,804),
("What Are You Really Paying for When You Buy Luxury?",1877,"10-09",39,1),
("Why Restaurants Give You Free Bread - And Still Make More Money",216766,"10-07",1349,150),
("Why Outlet Stores Sell Designer Clothes So Cheap",148793,"10-03",755,40),
("Planet Fitness Has a Second Customer, and It's Not You",1112,"09-28",30,1),
("How Empty Mattress Stores Make So Much Money",108326,"09-27",390,36),
("Why Costco's Cheapest Deals Make It So Much Money",20495,"09-26",103,8),
("The Real Reason Dollar Stores Are So Profitable",12575,"09-25",67,5),
]
MOGUL = [  # Mogulnomics (UCVXppDCH6pNktlMuA7fcTtQ), long uploads since Nov 16 (Shorts excluded)
("Amazon Says Free Shipping. Who Actually Pays for It?",169,"12-03",2,0),
("Stores Charge 3% extra for Credit Cards which Nobody wants to Pay",41273,"11-30",229,110),
("HP's $49 Printer Is Cheap. The Ink Is the Business.",189,"11-29",1,1),
("Your \"Free\" Flight Isn't Free. Here's Who Pays for it.",3623,"11-23",51,10),
("How Credit Card Companies Make Money From You (Even If You Pay in Full)",390334,"11-21",1564,266),
("How Costco Makes Money Selling $1.50 Hot Dogs",5317,"11-18",40,4),
("Nvidia Just Lost $1.76 Trillion. What Happens Now ?",469,"11-18",6,1),
("Can Nvidia Survive Without Jensen Huang?",182,"11-16",2,1),
]
DANO = [  # TheDanocracy (UCq7-Jdgw4NxokAuKjfoGdPg) -- mostly 3-min photo-mystery Shorts; long (>10 min) uploads only
("Everything You Didn't Know About Alcatraz",24501,"11-27",259,17),
("Everything You Didn't Know About The Everglades",23500,"11-19",294,19),
("Why Mount Everest Still Has 200 Bodies On It",58578,"11-12",324,21),
("I Investigated Why Mattress Stores Never Shut Down",333387,"10-09",1795,124),
]
# Search clusters (published after Aug 15 2026, US/en, order=viewCount, medium length): views of every hit
SEARCH = {
 "Costco $1.50 hot dog": [13347,5306,931,615,763,607,357,848,222,528,309,547,308,144],  # 14 copies; Long Explains 13.3K (mass uploader, ~8/day, median not scored)
 "$5 rotisserie chicken": [29044,362,58,138,28,21,38,25,87,7,12,3],  # only Business Decoded broke out
 "$7 latte / coffee shop": [523,604,554,206,317,76,70,60,61,64,26,31,27,22,17],  # 15 videos, none >604 -> FLOP cluster
 "mattress stores": [714359,333387,108326,33902,7831,602,398,306,287,176,163,269,344,220],  # Grant Rudow 714K is a money-laundering video, not mattress-specific
 "fast food chain business breakdown": [115,17],
 "Amazon Prime subscription": "off-format (senior/UK/India Prime-rule clickbait) - no breakdown videos",
}
