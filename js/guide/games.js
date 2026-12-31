// Tutorial steps. The format is explained at the top of guide.js.
// Most game controls have no id, so they are found by the start of their own words. That also keeps a step from
// pointing at the wrong control when the tutorial is opened in the middle of a round.
{const all=s=>[...document.querySelectorAll('#main '+s)],starts=(e,t)=>e.textContent.trim().startsWith(t);
const btn=t=>()=>all('button').find(b=>starts(b,t)),slide=t=>()=>all('.ctl label').find(l=>l.textContent.includes(t)),para=t=>()=>all('.sec p').find(p=>p.textContent.includes(t));
const group=t=>()=>all('.seg').find(g=>starts(document.getElementById(g.getAttribute('aria-labelledby'))||{textContent:''},t)); // buttons under a label

TOUR('detective',[
 {t:'Find the company in trouble',b:'You get three years of accounts for two invented companies. One is in trouble. Your job is to say which, and to mark the lines that show it.',at:'.lhead p',art:'read'},
 {t:'Not sure what a line means?',b:'This list explains every line in the accounts in plain words. Open it whenever a name is new to you.',at:'.sec details summary',art:'search',do:'tap here to open the list'},
 {t:'Hear from management',b:'Each company comes with a short quote from its managers. Check whether the numbers below agree with it.',at:'[aria-label$="lines you can mark"] .note',art:'chat'},
 {t:'Mark what worries you',b:'Read a row across to see three years of one line. Tap its name to mark it. You can mark three in total, across both companies.',at:'[data-line="0sales"]',art:'tap',do:'tap the name to mark it, then tap again to clear it'},
 {t:'Name the company last',b:'Tapping a company here ends the round at once, so finish your marks first.',at:'[aria-label="Which company is in trouble?"]',art:'choose'},
 {t:'See what gave it away',b:'The real clues light up in the table, with the reason for each. The right company earns 50 points, each real clue 25, up to two. A harmless mark costs 10.',art:'score'}]);

TOUR('priced',[
 {t:'Work backward from the price',b:'First find a forecast that explains the share price. Then decide whether a company like this could manage it.',at:'.lhead p',art:'read'},
 {t:'See how fast it has grown',b:'Each bar is one past year of sales growth. Use it as a starting point for your own guess about the next ten years.',at:()=>all('.sec .chart')[0],art:'bars'},
 {t:'Set the growth',b:'This is how fast you think sales will grow. Growing costs money too, so more growth does not always make the shares worth more.',at:slide('Sales growth a year'),art:'slider',do:'drag the slider and watch the bars below',on:'input'},
 {t:'Set the profit margin',b:'This is the part of each $1 of sales left as profit in year ten. The slider under it sets the yearly return you want.',at:slide('Profit margin by year ten'),art:'slider',do:'drag the margin slider',on:'input'},
 {t:'Bring the two bars level',b:'One bar is the price now. The other is what a share is worth if your forecast comes true. The text below tells you how far apart they are.',at:'.sec .hb',art:'bars'},
 {t:'Move on when they match',b:'This button works once you are within 3% of the price. Next you see 400 similar companies and say how likely your forecast is.',at:btn('Use this forecast'),art:'tap'},
 {t:'See how many managed it',b:'The result counts the companies that reached both your growth and your margin. A call that fits that count scores best, and an easier matching forecast would lower it.',art:'score'}]);

TOUR('squeeze',[
 {t:'Bet on a price falling',b:'You sell borrowed shares and must buy them back later. The company really is overpriced, but the price can still rise first.',at:'.lhead p',art:'read'},
 {t:'Check how crowded it is',b:'Look for the percentage already sold short. When many people make the same bet, a rising price can force them all to buy at once.',at:para('already sold short'),art:'read'},
 {t:'Choose your size',b:'More shares mean a larger gain if the price falls and a larger loss if it rises.',at:group('How many shares'),art:'choose',do:'tap a size, you can still change it'},
 {t:'Set your loss limit',b:'This is a promise to yourself. The game will not get you out when you reach it, so you have to act on it.',at:group('What is the most'),art:'choose',do:'tap an amount, you can still change it'},
 {t:'Open the short',b:'This button works once you have chosen both. After that, your plan is fixed for this round.',at:btn('Sell the shares short'),art:'tap'},
 {t:'Play it week by week',b:'Each week you hold, buy back half or buy back all. Watch the chart of your account: if it drops below what the broker requires, you are closed out.',art:'chart'},
 {t:'Score the plan, not the profit',b:'Half the score is for a size that fits your limit, half for keeping to the limit. You also see the whole price path and 300 others.',art:'many'}]);

TOUR('betsize',[
 {t:'Decide how much to bet',b:'The odds stay the same for all 50 flips. The only thing you choose is the share of your money to risk each time.',at:'.lhead p',art:'read'},
 {t:'Read the odds first',b:'Check two things here: how often the coin lands your way, and how much you win for each $1 bet when it does.',at:para('The coin lands your way'),art:'read'},
 {t:'Make a first guess',b:'Pick the share that would leave the middle person with the most. This guess is not scored, but you compare it with the answer later.',at:slide('My guess for the best share'),art:'slider',do:'drag the slider to your guess',on:'input'},
 {t:'Start the flips',b:'This locks your guess and opens the game. Your guess becomes the starting bet size.',at:btn('Lock in my guess'),art:'tap'},
 {t:'Flip and adjust',b:'You can flip once, flip five times or play the rest in one go. Move the slider between flips to change your bet, and watch your money on the chart.',art:'chart'},
 {t:'Separate skill from luck',b:'The result replays your bets with 1,000 other runs of luck. The score looks only at your bet sizes, not at how the coins fell.',art:'many'}]);

TOUR('crash',[
 {t:'Plan now, get tested later',b:'You write down what you will do in a market fall. Then you live through 36 months and see whether you stick to it.',at:'.lhead p',art:'read'},
 {t:'Decide for each fall',b:'There are three rows like this, one for each depth of fall. Your choice is what you promise to do the first time the fund drops that far.',at:group('When the fund is down'),art:'choose',do:'tap a choice, you can still change it'},
 {t:'Plan your way back',b:'If you sell, this says what you do when the fund climbs back to the price you last sold at.',at:group('If I have sold'),art:'choose',do:'tap one of the two'},
 {t:'Say when you need the money',b:'The date matters: part of the score checks whether your plan suits it.',at:group('I need this money in'),art:'choose',do:'tap a date'},
 {t:'Start the clock',b:'Once you start, the plan is fixed for this round. If a row is still empty, a message tells you which one.',at:btn('Start the 36 months'),art:'tap'},
 {t:'Take it one month at a time',b:'You see a headline and the fund price, choose what to do, then go to the next month. Your written plan stays there to read.',art:'chart'},
 {t:'Compare plan and actions',b:'Following your plan earns up to 80 points, a plan that suits your date up to 20. The money you end with is not scored.',art:'score'}]);

TOUR('howsure',[
 {t:'Test how sure you are',b:'You do not need to know the answers. The skill here is giving a range that is honest about what you do not know.',at:'.lhead p',art:'read'},
 {t:'Read the question',b:'Think of the lowest and highest answers that would still not surprise you much.',at:'.sec p.lead',art:'read'},
 {t:'Type a low and a high number',b:'Aim to be 90% sure the answer is between them. The label above each box says which unit to use.',at:'.sec .form',art:'type',do:'type a number in the first box',on:'input'},
 {t:'Lock in the range',b:'You cannot go back to a question after this. The answers stay hidden until you have done all ten.',at:'.sec form button[type="submit"]',art:'tap'},
 {t:'See which ranges held',b:'The result counts how many answers fell inside, draws each range against its answer, and explains every answer.',art:'checks'},
 {t:'Aim for narrow and honest',b:'You lose points for a wide range, and far more for the distance by which you miss. The score is the average of ten questions.',art:'score'}]);

TOUR('desk',[
 {t:'Match the order to the job',b:'You get six tasks. Each needs shares bought or sold, and your job is to pick the kind of order that serves it best.',at:'.lhead p',art:'read'},
 {t:'Read what the task needs',b:'Look for what matters most: getting the trade done, or getting a certain price. Your order is marked against that need.',at:()=>all('.sec h2').find(h=>starts(h,'Task '))?.nextElementSibling,art:'read'},
 {t:'Read the quotes',b:'The best prices are in the top row. Compare the number of shares there with the size of your task to see whether you would reach the lower rows.',at:()=>all('.sec h3').find(h=>h.textContent.includes('quotes'))?.nextElementSibling,art:'read'},
 {t:'Pick an order type',b:'The line under the buttons says what each type does. Types that need a price also open a box for it.',at:'[aria-label="Order type"]',art:'choose',do:'tap each type and read what it does'},
 {t:'Send it when you are ready',b:'You cannot take an order back in this game. After sending, you watch one price path and see how other orders did on it.',at:btn('Send the order'),art:'tap'},
 {t:'One lucky path does not count',b:'Each task runs your order on 300 random price paths and compares it with the best order we found. Your score is the average of the six tasks.',art:'many'}]);

TOUR('foolme',[
 {t:'Try to beat simply holding',b:'You test trading rules on past prices, then bet on one of them. The question is whether you found a pattern or just luck.',at:'.lhead p',art:'read'},
 {t:'Choose a kind of rule',b:'Each kind reads past prices in its own way. The text below the buttons says when it buys and sells.',at:'[aria-label="Kind of rule"]',art:'choose',do:'tap another kind of rule'},
 {t:'Change its settings',b:'These sliders set the numbers the rule uses. Nothing is tested until you press the button below.',at:()=>all('.sec .ctl')[0],art:'slider',do:'drag a slider',on:'input'},
 {t:'Run the test',b:'Test one setting, or let the computer try 200 at once. A chart then compares the rule with holding, and a table keeps every try.',at:()=>btn('Test this rule')()?.parentElement,art:'chart'},
 {t:'Pick the rule you trust',b:'Every rule you have tested appears in this menu, with how far it finished ahead of holding or behind it.',at:'#fool-pick',art:'choose'},
 {t:'Say how sure you are',b:'Set the chance that your rule beats holding over years you have not seen. The button below then ends the round.',at:slide('Chance that it beats holding'),art:'slider',do:'drag the slider to set a chance',on:'input'},
 {t:'Find out if it was luck',b:'You see the next years, whether a pattern was there, and 200 other futures. The closer your chance was to how often the rule won in them, the higher the score.',art:'many'}]);

TOUR('arbhunt',[
 {t:'Hunt for a gap that pays',b:'Each of the eight rounds shows three pairs of prices. At most one trade still makes money after its costs.',at:'.lhead p',art:'read'},
 {t:'Keep an eye on your checks',b:'You get three checks a round. The gaps shrink each time you use one, but not while you think.',at:()=>all('.sec p.why').find(p=>/checks?( left|\.)/.test(p.textContent)),art:'read'},
 {t:'Compare the two prices',b:'You buy at the ask and sell at the bid. The fee you have to take off is under the table.',at:'.sec .sec .scroll',art:'read'},
 {t:'Work it out yourself',b:'Open this for the sum to do. Type your own answer there, and a check tells you whether it is right and shows the exact profit.',at:'.sec .sec details summary',art:'type',do:'tap here to open the sum'},
 {t:'Choose one trade or pass',b:'The numbers match the three pairs above. The last choice is to pass, for when you think nothing pays.',at:'[aria-label="Your one trade"]',art:'choose',do:'tap a choice, you can still change it'},
 {t:'Lock it in',b:'This ends the round. You then see what every trade would have paid, and the mistakes that made a gap look real.',at:btn('Lock it in'),art:'tap'},
 {t:'How you score',b:'A trade that pays, or a pass when nothing ever paid, earns 100. A pass after a good trade has closed earns 50. The score is the average of eight rounds.',art:'score'}]);

TOUR('scam',[
 {t:'Judge ten messages',b:'Some of these messages are scams that look professional. Others are honest but look odd. You decide which is which.',at:'.lhead p',art:'read'},
 {t:'See what kind it is',b:'This line says which message you are on and how it reached you, such as an email or a direct message.',at:()=>all('.sec h2').find(h=>/^\d+ of \d+:/.test(h.textContent)),art:'read'},
 {t:'Tap the warning signs',b:'Mark only the phrases that worry you. A harmless one costs a point, and there may be none to find.',at:'[aria-labelledby="sc-ask"]',art:'tap',do:'tap a phrase, then tap it again'},
 {t:'Then make your call',b:'Either button ends this message, so finish marking phrases first.',at:'[aria-label="Your decision"]',art:'choose'},
 {t:'Learn from each answer',b:'After every call you see which phrases were warning signs, why, and what to do if you get a message like it.',art:'checks'},
 {t:'How you score',b:'A right call earns 6 points and the phrases up to 4 more. At the end you see the scams you trusted and the honest messages you rejected.',art:'score'}]);

TOUR('rates',[
 {t:'Guess which price moves most',b:'Interest rates change, and every price here reacts. You put them in order before you see what happened.',at:'.lhead p',art:'read'},
 {t:'Check which way rates go',b:'Rates can rise or fall from round to round. The line below tells you whether prices fall or rise as a result.',at:()=>all('.sec ol')[0]?.parentElement.querySelector('h2'),art:'read'},
 {t:'Read when the money arrives',b:'Each item says what it pays and for how long. The idea at the top of the page shows how waiting changes what money is worth.',at:'.sec ol li p',art:'read'},
 {t:'Put the items in order',b:'The biggest mover belongs at the top and the smallest at the bottom. Up and Down move an item one place.',at:'.sec ol li .row',art:'order',do:'tap Down, then Up to put it back'},
 {t:'Guess the size too',b:'Set how far you think your top item moves. A closer guess earns more points.',at:slide('How far does the biggest mover'),art:'slider',do:'drag the slider to your guess',on:'input'},
 {t:'Lock in your order',b:'This ends the round and shows how far every price moved, along with the right order and the reason for it.',at:btn('Lock in my order'),art:'tap'},
 {t:'Score, then experiment',b:'The order is worth up to 70 points and the size up to 30. Afterward, sliders open lower on the page so you can try other rates.',art:'bars'}]);

TOUR('takeovers',[
 {t:'Judge twelve takeovers',b:'Each deal either closes and pays a little, or fails and usually costs much more. You decide how likely it is and how much to put in.',at:'.lhead p',art:'read'},
 {t:'Compare three prices',b:'Look at the price now, the cash offer and the price if it fails. They show what you could gain and what you could lose.',at:()=>all('.sec h2').find(h=>starts(h,'Deal '))?.nextElementSibling,art:'bars'},
 {t:'Read the signals',b:'These lines are what has been written about the deal. Some make it more likely to close and some less, and they do not all weigh the same.',at:()=>all('.sec h3').find(h=>starts(h,'What has been written'))?.nextElementSibling,art:'read'},
 {t:'See what the market thinks',b:'This turns the prices into a chance of closing. It is shown for the first two deals. After that, a button opens it.',at:()=>{const p=para('the price is a fair bet')();return p&&!p.hidden?p:btn('Show the market')()},art:'read'},
 {t:'State your own chance',b:'Say how likely you think it is that the deal closes. A chance above the market\u2019s means the price looks low to you.',at:slide('Your chance that it closes'),art:'slider',do:'drag the slider to your chance',on:'input'},
 {t:'Choose how much to put in',b:'Nothing is a choice too. Your pick is final only when you press the button below it.',at:group('How much of your money'),art:'choose',do:'tap an amount, you can still change it'},
 {t:'See the odds after each deal',b:'You learn the result and the true chance. After twelve deals, up to 60 points are for your chances and 40 for your stakes. Profit does not count.',art:'score'}]);
}
