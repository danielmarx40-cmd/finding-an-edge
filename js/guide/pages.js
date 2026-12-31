// Tutorial steps. The format is explained at the top of guide.js.
// A section of the page found by its heading.
const secOf=t=>[...document.querySelectorAll('#main .sec')].find(s=>s.querySelector('h2')?.textContent===t);
TOUR('home',[
 {t:'Welcome',b:'This page lists every lesson and tool. Press Next for a short look around.',at:'.hero h1',art:'read'},
 {t:'Pick up where you stopped',b:'This button opens your next lesson. If you left one partway, it takes you back to the section you were reading.',at:'.hero .btn.primary',art:'tap'},
 {t:'Find a lesson',b:'The list below shrinks as you type. It checks titles, descriptions and subjects.',at:'#find',art:'search',do:'type a word such as risk',on:'input'},
 {t:'Follow a track',b:'Lessons are grouped by subject and run in a sensible order. A check mark means you finished one.',at:'.track',art:'checks'},
 {t:'Practice with the tools',b:'Tap a card to open a game or calculator. You can try each idea there without using real money.',at:'.band.dark .toolset a',art:'choose'}]);

TOUR('tools',[
 {t:'Learn by playing',b:'The first group holds the games and the practice market. Each card says what you will do. Tap one to open it.',at:'.toolset a',art:'choose'},
 {t:'Work with your own numbers',b:'The second group is for looking things up and testing ideas, with charts, calculators and insider filings.',at:'.toolset a[href="#screener"]',art:'slider'},
 {t:'Bring back what you learned',b:'Review asks questions from lessons you have finished, so you do not forget them.',at:'.toolset a[href="#review"]',art:'checks'},
 {t:'Keep notes on your trades',b:'The journal stores your reasons for a trade, on paper or for real, and later shows how they turned out.',at:'.toolset a[href="#journal"]',art:'keep'},
 {t:'Finding your way back',b:'Every tool has an All tools link above its title that returns to this page. Each one also has its own tutorial.',art:'tap'}]);

TOUR('screener',[
 {t:'Choose the order',b:'Each button sorts the list by one fact, such as the date or the amount bought. The top row comes first on that fact only. It is not a better company.',at:'.sec:nth-of-type(1) .seg',art:'order',do:'tap a different order',on:'click'},
 {t:'Look for one company',b:'Type part of a name here and the list keeps only the matches. Clear the box to see everyone again.',at:'#find-co',art:'search'},
 {t:'Open the details',b:'You will see what was reported, why people look at it and what it cannot tell you. On a phone, swipe the table sideways for more columns.',at:'.sec:nth-of-type(1) tbody tr',art:'tap',do:'tap the button in this row'},
 {t:'Build a rule for the past group',b:'These sliders set how much each fact counts when the rule picks 25 companies from an older group. Your settings are remembered.',at:'.sec:nth-of-type(2) .ctl',art:'slider'},
 {t:'See how the rule did',b:'The typical gap is how far your picks ended from the market. Compare it with everyone in this half.',at:'.sec:nth-of-type(2) .stats',art:'bars'},
 {t:'Save this check for last',b:'This opens companies your rule has not been tuned on. It is a fair test only if you have stopped changing the sliders.',at:'.sec:nth-of-type(2) .btn.primary',art:'many'}]);

TOUR('lab',[
 {t:'Choose what to study',b:'The chart and the rule test below both switch to the stock or fund you tap.',at:'.sec:nth-of-type(1) .seg',art:'choose',do:'tap another name'},
 {t:'Add an indicator',b:'Averages and bands are drawn over the price. RSI and Volume open a second chart under it.',at:'.sec:nth-of-type(1) .seg:nth-of-type(2)',art:'chart',do:'tap RSI'},
 {t:'Move through time',b:'Set the first year and how many years to show. This changes the chart only, not the rule test.',at:'.sec:nth-of-type(1) .ctl',art:'slider',do:'drag a slider',on:'input'},
 {t:'Pick a trading rule',b:'The rule decides on which days you own the stock. The rest of the time you hold cash.',at:'.sec:nth-of-type(2) .seg',art:'tap',do:'tap a rule'},
 {t:'Tune it on the practice years',b:'Each rule has its own settings. The trading cost is taken off every time you buy or sell.',at:'.sec:nth-of-type(2) .ctl',art:'slider',do:'drag a slider',on:'input'},
 {t:'Compare it with doing nothing',b:'Set your rule beside buying and holding. Look at the worst drop and the number of trades, not only the yearly return.',at:'.sec:nth-of-type(2) .stats',art:'bars'},
 {t:'Then test it on fresh data',b:'When you are done tuning, the button under the results shows years you have not seen. This one runs the same settings on all ten names.',at:'.sec:nth-of-type(3) .btn',art:'many'}]);

TOUR('deal',[
 {t:'Start from an example',b:'Each button fills in every box with an invented deal, so you can see how a risky one and a calmer one differ.',at:'.sec:nth-of-type(1) .row',art:'choose',do:'tap one of the examples'},
 {t:'Enter the cash offer',b:'This is what the buyer has agreed to pay for each share. The gap between it and the share price now is your possible gain.',at:'.form > div:nth-child(2)',art:'type'},
 {t:'Guess the price if it fails',b:'If the deal is called off, the shares may fall. Your guess here sets the size of the loss.',at:'.form > div:nth-child(3)',art:'type'},
 {t:'Add your own estimate',b:'How likely do you think the deal is to close? The results below update as you type.',at:'.form > div:nth-child(5)',art:'type',do:'type a different chance',on:'input'},
 {t:'Compare two chances',b:'"Chance the price implies" is the break-even point. The last figure is your average result if your own estimate is right.',at:'.sec:nth-of-type(1) .stats',art:'score'},
 {t:'Find where the line crosses zero',b:'The chart shows the average result for every chance of closing. "You" marks your estimate, and below the dashed line you lose on average.',at:'.sec:nth-of-type(1) .chart',art:'chart'}]);

TOUR('market',[
 {t:'Follow your round',b:'Here you see the week, what your pretend money is worth and how much of it is invested now.',at:'.sec:nth-of-type(1) .stats',art:'read'},
 {t:'Choose how much to invest',b:'Your choice applies from the next week until you change it. Changing it has a small cost.',at:'.sec:nth-of-type(1) .seg',art:'tap',do:'tap a share'},
 {t:'Read the mystery chart',b:'Everything left of "You start here" is history. New weeks appear on the right, with a dot wherever you bought or sold.',at:'.sec:nth-of-type(1) .chart',art:'chart'},
 {t:'Move time forward',b:'Go one week or four weeks at a time. You cannot go back, and skipping to the end finishes the round.',at:'.sec:nth-of-type(1) > .row',art:'swipe'},
 {t:'Your record builds up here',b:'Only finished rounds count. One round says little about skill, so look at the average over many.',at:'.sec:nth-of-type(2)',art:'keep'},
 {t:'At the end of a round',b:'You find out what the chart was. Your result is set beside simply holding, and your timing is compared with the same moves made in other weeks.',art:'score'}]);

TOUR('builder',[
 {t:'Pick a starting point',b:'Each button sets up a common options position. The line under the buttons says what it does.',at:'.sec:nth-of-type(1) .seg',art:'choose',do:'tap a position'},
 {t:'Set the expected swings',b:'Implied volatility is how much the market expects the price to move. A higher number makes calls and puts cost more.',at:'.sec:nth-of-type(1) .form > div:nth-child(3)',art:'type',do:'type a different number',on:'input'},
 {t:'Adjust each part',b:'Every part of the position has its own row. Buy or sell, choose a call, put or shares, then set the strike and the amount.',at:'select[aria-label="Part 1: buy or sell"]',art:'order'},
 {t:'Check the limits first',b:'See what you pay or receive, the most you can make and the most you can lose. "No limit" on a loss means it has no cap.',at:'.sec:nth-of-type(2) .stats',art:'bars'},
 {t:'Read the two lines',b:'One line shows profit or loss at expiry for each share price. The other shows it on an earlier day. Below the dashed line is a loss.',at:'.sec:nth-of-type(2) .chart',art:'chart'},
 {t:'Let time pass',b:'Move the days forward or change volatility. The line for the earlier day moves, while the one at expiry stays put.',at:'.sec:nth-of-type(2) .ctl',art:'slider',do:'drag the time slider',on:'input'}]);

TOUR('mix',[
 {t:'Start with an example',b:'Each button sets all the fund sliders at once. They are there to compare, not to copy.',at:'.sec:nth-of-type(1) .row',art:'choose',do:'tap one of the mixes'},
 {t:'Change the blend',b:'Every fund has a slider like this one. They do not have to add up to 100, because each is scaled to its part of the whole.',at:'.ctl label',art:'slider',do:'drag this slider',on:'input'},
 {t:'Decide what happens each year',b:'Funds grow at different speeds, so a mix drifts. Choose whether it is reset to your shares every January.',at:'.sec:nth-of-type(1) .seg',art:'order',do:'tap a choice'},
 {t:'Pick the period and the fee',b:'Choose the first year of the test and a yearly fee. Try another start year, because the results can change a lot.',at:'.sec:nth-of-type(1) .ctl:last-child',art:'slider'},
 {t:'Look past the growth',b:'The largest fall, the worst 12 months and the longest wait show what holding this mix would have felt like.',at:'.sec:nth-of-type(2) .stats',art:'bars'},
 {t:'Follow the path',b:'The chart shows how the starting amount moved over the years. Unless your mix is only the large stock fund, a second line shows that fund.',at:'.sec:nth-of-type(2) .chart',art:'chart'},
 {t:'See where the risk sits',b:'With two or more funds, tables show how much of the ups and downs each one caused and how closely they moved together.',at:'.sec:nth-of-type(2) h3 + .scroll',art:'read'}]);

TOUR('plan',[
 {t:'Set what you put in',b:'Choose a starting amount, a monthly amount and a number of years. The range below redraws as you drag.',at:'.ctl label:nth-child(2)',art:'slider',do:'drag the monthly amount',on:'input'},
 {t:'Growth is your guess',b:'Nobody knows this number in advance. Try a low one as well as a high one before you look at the result.',at:'.ctl label:nth-child(4)',art:'slider',do:'try a lower number',on:'input'},
 {t:'Add ups and downs',b:'A bigger yearly swing pushes the lucky and unlucky results further apart.',at:'.ctl label:nth-child(5)',art:'many',do:'drag the swing to the right',on:'input'},
 {t:'Include the fees',b:'A small yearly fee adds up. The results show how much it takes from the middle result over the whole period.',at:'.ctl label:nth-child(6)',art:'slider',do:'drag the fee',on:'input'},
 {t:'Read the range, not one number',b:'Compare what you put in with the middle result, then with the low and high ends. Everything is in today\u2019s money.',at:'.sec:nth-of-type(2) .stats',art:'bars'},
 {t:'Watch the gap open up',b:'The lines show lucky, middle and unlucky results over time. Where a line is under what you put in, you have lost buying power.',at:'.sec:nth-of-type(2) .chart',art:'many'}]);

TOUR('review',[
 {t:'See what is waiting',b:'"Ready now" counts the questions due today. They come only from lessons you have finished, so it starts at zero.',at:'.sec .stats',art:'bars'},
 {t:'Start a round',b:'If questions are due, a review button shows how many. The practice button picks five from any lesson and saves nothing.',at:'.sec .row .btn:last-child',art:'tap',do:'tap the practice button to see a question'},
 {t:'Answer from memory',b:'Say the answer to yourself, then tap the choice that matches. You see the reason straight away.',art:'choose'},
 {t:'Missed questions return sooner',b:'In a real review, a missed question comes back the next day. Each right answer makes the wait longer.',at:'.wrap > .note',art:'order'},
 {t:'At the end of a round',b:'You see how many you got right, with links to the lessons behind any you missed.',art:'score'}]);

TOUR('journal',[
 {t:'Name your main reason',b:'Your results are grouped by this later, so pick the one that truly made you interested.',at:'.form > div:nth-child(3)',art:'choose',do:'choose a reason',on:'change'},
 {t:'Decide when you would get out',b:'Set the price that would tell you the idea was wrong. For a buy it sits below the entry price, and for a short above it.',at:'.form > div:nth-child(6)',art:'type'},
 {t:'Work out a size',b:'Once the account, this risk and both prices are filled in, the line under the form shows how many shares fit.',at:'.form > div:nth-child(8)',art:'type',do:'type a different number',on:'input'},
 {t:'Say how sure you are',b:'Give your honest chance of being right. The results later set it beside how often you actually won.',at:'.form > div:nth-child(9)',art:'score'},
 {t:'Write the reasoning',b:'Say why the opportunity exists and who might be selling to you or buying from you. A full sentence is needed here.',at:'#j-why',art:'type'},
 {t:'Save the plan',b:'Nothing is kept until you press this. If something is missing, a message says what to add.',at:'.sec:nth-of-type(1) > .btn.primary',art:'keep'},
 {t:'Close trades to see results',b:'Saved plans are listed below this box. Add the exit price when a trade ends, and wins and averages appear here by reason.',at:'.sec:nth-of-type(2)',art:'bars'}]);

TOUR('about',[
 {t:'What this course is for',b:'Read this first. It says what the course can teach you and what it cannot tell you about your own money.',at:()=>secOf('For education only')?.querySelector('p'),art:'read'},
 {t:'Know which numbers are which',b:'This list explains what the prices and filings on the site are, and which rules can go out of date.',at:'.sec:nth-of-type(2) li',art:'checks'},
 {t:'How to treat a filing',b:'A filing shows what was reported, not the reason for it. The official copy is the one to trust.',at:()=>secOf('Reading insider filings fairly')?.querySelector('p'),art:'search'},
 {t:'If something looks wrong',b:'This part says how to report a mistake. Note the page and what looks wrong, so it can be checked.',at:()=>secOf('Found a mistake?')?.querySelector('p'),art:'chat'},
 {t:'See whose work is used here',b:'The font, public data and names that come from others are listed here, along with who they belong to.',at:()=>secOf('Credits and licenses')?.querySelector('li'),art:'read'},
 {t:'What happens to your notes',b:'See where your progress and trades are stored, and what happens when you ask Claude a question.',at:()=>secOf('Privacy')?.querySelector('p'),art:'keep'}]);

TOUR('saved',[
 {t:'What is stored so far',b:'These counts show what the course remembers about you, such as finished lessons and saved trades.',at:'.sec:nth-of-type(1) .stats',art:'bars'},
 {t:'Make a backup',b:'Do this before you change phones or clear your browser. It holds your lessons, trades, review and practice rounds.',at:'.sec:nth-of-type(2) .row',art:'keep'},
 {t:'Bring a backup back',b:'Choose the saved file here, or paste a copied backup into the box below it. It adds to what is here and removes nothing.',at:'#restore-file',art:'order'},
 ...(STANDALONE&&!matchMedia('(display-mode: standalone)').matches?[{t:'Put it on your Home Screen',b:'These steps make the course open like an app. Safari is then less likely to clear your progress.',at:()=>secOf('Install as an app'),art:'tap'}]:[]),
 {t:'Start over with care',b:'This clears lessons, review and practice rounds but keeps trades. It asks once more before it clears anything, so make a backup first.',at:()=>secOf('Start over')?.querySelector('.btn'),art:'checks'}]);

// Owner only.
TOUR('add',[
 {t:'Name the topic',b:'A narrow topic gives a clearer lesson than a broad one. Typing here saves nothing yet.',at:'#topic-title',art:'type',do:'type something you want to understand',on:'input'},
 {t:'Say what you want from it',b:'You can leave this empty. A line about what confuses you, or an example to cover, shapes the lesson.',at:'#topic-why',art:'type'},
 {t:'Have the lesson written now',b:'This saves the topic and asks Claude for a full lesson. If the page cannot reach Claude, you get text to copy and a box for the reply.',at:'.sec:nth-of-type(1) .row',art:'chat'},
 {t:'Or keep it for later',b:'This saves only the idea. It also joins the lesson list on the home page.',at:'.sec:nth-of-type(1) > .btn',art:'keep'},
 {t:'Find your topics again',b:'Everything you added is listed here. Open one to read it or have it written. Delete asks once more before removing it.',at:'.sec:nth-of-type(2)',art:'checks'},
 {t:'Check what was written',b:'Nobody reviews these lessons. Open the sources and confirm important facts before you rely on them.',art:'read'}]);

TOUR('idea',[
 {t:'This one is still an idea',b:'The title and a short note are saved, but there is no lesson behind them yet.',at:'.lhead h1',art:'read'},
 {t:'Turn it into a lesson',b:'This asks Claude, using your own account. If the page cannot reach Claude, you get text to copy and a box for the reply.',at:'.page .sec .row',art:'chat'},
 {t:'What you get',b:'The finished lesson opens on this page, with a visual to try, a decision and a short quiz. Confirm important facts yourself.',art:'chart'},
 {t:'Look at the others in this group',b:'These links open the other lessons and ideas in the same group. You can come back to this one at any time.',at:'.side h2',art:'checks'}]);
