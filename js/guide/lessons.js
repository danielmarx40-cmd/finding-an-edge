// Tutorial steps. The format is explained at the top of guide.js.
// Each lesson's steps cover only its own visual. SL(n) is the nth slider of the first group in it.
const SL=n=>`.ctl label:nth-of-type(${n})`;

// Ways to invest
Object.assign(LESSON_TIPS,{
own:[
 {t:'Set the start year',b:'This is when $10,000 goes into each of the five investments. All the totals and lines start again from the year you pick.',at:SL(1),art:'slider',do:'drag the slider to another year',on:'input'},
 {t:'Read the total and the worst drop',b:'The big number is what $10,000 became. The label also gives the worst drop, the largest fall from a high point along the way.',at:'.stats',art:'read'},
 {t:'Compare the five lines',b:'Look for a line that falls while another holds steady. Then see how long the fallen one takes to recover.',at:'.chart',art:'chart'}],
passive:[
 {t:'Choose five companies',b:'Tap a company to pick it, and tap it again to drop it. You can hold five at most.',at:'.chips',art:'tap',do:'tap any company'},
 {t:'Start the race',b:'This button counts down the picks you have left. It starts working when you have exactly five.',at:'.chips + .btn',art:'choose'},
 {t:'Compare yourself with luck',b:'You then see your five next to an index fund, and the share of random picks you beat. Check both, not only your ending value.',art:'many'}],
styles:[
 {t:'Choose where the window starts',b:'Growth and value are compared from this year on. The same two styles can look very different from another start.',at:SL(1),art:'slider',do:'drag the start year to the right',on:'input'},
 {t:'Choose how long you hold',b:'This sets the length of the window. Stretch it and see whether the winner named below stays the same.',at:SL(2),art:'slider',do:'drag the slider to a longer hold',on:'input'},
 {t:'Read the single line',b:'The dashed line means a tie since the start. Above it growth is ahead, and below it value is ahead.',at:'.chart',art:'chart'}],
income:[
 {t:'Set the start year',b:'This is when $10,000 is invested. Try a few years, because the gap between the three results changes with the start.',at:SL(1),art:'slider',do:'drag the slider to another year',on:'input'},
 {t:'Compare three results',b:'The first box ignores dividends and the second reinvests them. The third puts the same money in the whole market.',at:'.stats',art:'read'},
 {t:'See what dividends add',b:'The gap between the two lines for the same company comes from its dividends. Check where the market line ends too.',at:'.chart',art:'chart'}],
horizon:[
 {t:'Read the bars from left to right',b:'Each bar is a holding time, from one day to 20 years. Its height shows how often a hold that long ends with a gain.',at:'.chart',art:'bars'},
 {t:'Set how often you trade',b:'Each trade pays the cost on the next slider. Watch the yearly loss to costs below as you trade more.',at:SL(1),art:'slider',do:'drag the slider to change the trades',on:'input'},
 {t:'Find your hurdle',b:'The last box is how often you must be right just to cover costs. It moves with the cost slider and the typical win or loss slider.',at:'.stats',art:'score'}],
lump:[
 {t:'Pick the moment to invest',b:'Both plans begin here and run for five years. Compare a start before a fall with a start after one.',at:SL(1),art:'slider',do:'drag the start to another date',on:'input'},
 {t:'Choose how slowly to invest',b:'This splits the $12,000 into equal monthly parts. Money still waiting earns nothing in this test.',at:SL(2),art:'slider',do:'drag the slider to spread it longer',on:'input'},
 {t:'One start date or many?',b:'The first two boxes are for your start date only. The last box counts wins across many start dates, so only the months slider changes it.',at:'.stats',art:'many'}]});

// Insiders and smart money
Object.assign(LESSON_TIPS,{
form4:[
 {t:'Tap a field on the form',b:'Each box is one field from the filing. Tap one and its meaning appears under the form.',at:'.form4',art:'tap',do:'tap any field'},
 {t:'Read what the field tells you',b:'This text changes with the field you tapped. It says what the entry means and what to compare it with.',at:'.why',art:'read'},
 {t:'Sort signal from noise',b:'Read each short filing and press one button. The reason shows right away, and you get a count after the last one.',at:'h3 ~ div',art:'choose'}],
signal:[
 {t:'Switch between the filings',b:'Each button opens a different real case. The facts below change with it.',at:'.seg',art:'tap',do:'tap another case'},
 {t:'Read the facts first',b:'Look at who bought, how many people bought, and how big the purchase was next to what they already had.',at:'ul',art:'read'},
 {t:'Commit before you see more',b:'Either button shows what came later. Nothing is scored, so press the one you honestly believe.',at:'.row',art:'choose'}],
cohort:[
 {t:'Filter the group',b:'Each button keeps only the companies that fit one popular rule. Watch the company count, because a small group proves less.',at:'.seg',art:'tap',do:'tap a different filter'},
 {t:'Change the waiting time',b:'This measures the same companies 3, 6 or 12 months after the purchase. Check whether a filter holds up at all three.',at:'.seg + .seg',art:'tap',do:'tap a different number of months'},
 {t:'Read the typical and the average',b:'The median gap is the company in the middle. The average adds everyone together. See whether the two agree.',at:'.stats',art:'bars'}],
f13:[
 {t:'Choose which pick to copy',b:'One button shows a purchase that went well and the other one that did not. Look at both before you judge.',at:'.seg',art:'choose',do:'tap the other pick'},
 {t:'Set your delay',b:'This counts the weeks between the public filing and your purchase. The "You buy" line on the chart moves with it.',at:SL(1),art:'slider',do:'drag the slider to wait longer',on:'input'},
 {t:'Check the difference',b:'It compares copying the pick with holding a plain index fund for the same time. Then change the years held and look again.',at:'.stats',art:'read'}]});

// The rest of both tracks
Object.assign(LESSON_TIPS,{
bonds:[
 {t:'Set the start year',b:'All four kinds of bonds start at 100 in this year. Watch how far apart they end up.',at:SL(1),art:'slider',do:'drag the slider to another year',on:'input'},
 {t:'Compare the worst drops',b:'Each label gives the largest fall for that kind of bond. Compare short-term Treasuries with the 20+ year ones.',at:'.stats',art:'read'},
 {t:'Estimate a price change',b:'Duration is how sensitive a bond is to rates. Set it, then move rates up or down and read the rough result below.',at:'h3 + .ctl',art:'slider',do:'drag either slider',on:'input'}],
reits:[
 {t:'Set the start year',b:'Property shares and the stock market both start at 100 here. The interest rate chart moves to the same years.',at:SL(1),art:'slider',do:'drag the slider to another year',on:'input'},
 {t:'Choose how many years to show',b:'A short window shows single swings. A long one shows whether they mattered in the end.',at:SL(2),art:'slider',do:'drag the slider to show more years',on:'input'},
 {t:'Check the rate chart too',b:'This line is the 10-year interest rate. Look at what property shares did above when it climbed, and when it fell.',at:'h3 + div .chart',art:'chart'}],
crypto:[
 {t:'Set the start year',b:'$10,000 is invested at the start of this year. Try several, because one lucky start can hide the risk.',at:SL(1),art:'slider',do:'drag the slider to another year',on:'input'},
 {t:'Set the coin share',b:'This is how much of the mix is the coin. The rest stays in the stock fund.',at:SL(2),art:'slider',do:'drag the slider to a larger share',on:'input'},
 {t:'Look at the labels, not only the money',b:'Each label gives the worst drop. Compare the mix with the stock fund alone, then ask if you could have sat through it.',at:'.stats',art:'read'}],
private:[
 {t:'Set the return before fees',b:'This is the kind of number a fund likes to advertise. Raise it until the fund matches the index after fees.',at:SL(1),art:'slider',do:'drag the slider to the right',on:'input'},
 {t:'Change the yearly fee',b:'This fee comes out every year, in good years and bad. The next slider takes a share of any profit on top.',at:SL(2),art:'slider',do:'drag the fee up or down',on:'input'},
 {t:'See who keeps the gain',b:'These boxes show $100 after 10 years in each choice, and how many dollars the fees took.',at:'.stats',art:'read'}],
buybacks:[
 {t:'Spend profit on buybacks',b:'This sets how much of each year\u2019s profit goes to buying back shares. The two lines show earnings per share with and without it.',at:SL(2),art:'slider',do:'drag the slider to the right',on:'input'},
 {t:'Change the price paid',b:'A higher P/E means the company pays more for each share. Watch how many shares it can remove in a year.',at:SL(3),art:'slider',do:'drag the slider to a higher price',on:'input'},
 {t:'Compare two kinds of growth',b:'Check earnings per share growth here against the real profit growth on the first slider. The gap comes from having fewer shares.',at:'.stats',art:'read'}],
short:[
 {t:'Pick the day you short',b:'The price chart further down marks this day. Compare a start before the jump with one after the peak. Around the peak, a single day can change the result a lot.',at:SL(1),art:'slider',do:'drag the start slowly to the right',on:'input'},
 {t:'Set how long you hold on',b:'You buy the shares back after this many trading days, unless losses push you out first.',at:SL(2),art:'slider',do:'try a short hold, then a long one',on:'input'},
 {t:'Check the worst moment',b:'A trade can end well after a frightening stretch. "Forced out" says yes if your whole $1,500 was gone along the way.',at:'.stats',art:'chart'}]});

// Two visuals have different controls in the private edition, so their steps are chosen when the tutorial opens.
const byEdition=(id,real,invented)=>Object.defineProperty(LESSON_TIPS,id,{enumerable:true,get:()=>REAL()?real:invented});
byEdition('f13d',[
 {t:'Choose a campaign',b:'Each button is one activist campaign. The results are measured from the week the news came out.',at:'.seg',art:'tap',do:'tap another campaign'},
 {t:'Compare the stock with the market',b:'Both boxes cover the same dates. A stock can rise and still trail the market, so read them as a pair.',at:'.stats',art:'read'},
 {t:'Find the marked date',b:'The dashed upright line marks a later turning point in the campaign. Look at what the price did before and after it.',at:'.chart',art:'chart'}],[
 {t:'Set the jump you missed',b:'This is how far the price rises before you can buy. The bigger it is, the more you pay for the same plan.',at:SL(1),art:'slider',do:'drag the slider to a bigger jump',on:'input'},
 {t:'Guess the chance it works',b:'The other sliders are your guesses about the plan. This one sets how likely success is, and the last one sets the fall if it fails.',at:SL(3),art:'slider',do:'drag the slider to change the chance',on:'input'},
 {t:'Compare buying late and early',b:'Look at the average result, then at the same bet made one day earlier. The gap is what the jump cost you.',at:'.stats',art:'read'}]);
byEdition('congress',[
 {t:'Add another index',b:'The second button adds a technology-heavy index to the boxes and the chart. Use it to judge what drives each fund.',at:'.seg',art:'tap',do:'tap the second button'},
 {t:'Compare return and worst drop',b:'Each box gives the total return, and its label gives the worst drop. Check the two funds against the plain market.',at:'.stats',art:'read'},
 {t:'See how alike they move',b:'This note compares one fund\u2019s weekly moves with two indexes. The closer the number is to 1, the more alike they are.',at:'.note',art:'chart'}],[
 {t:'Set how late you find out',b:'This is the wait between the trade and the day you read about it. The slider above it sets how fast the price moves.',at:SL(3),art:'slider',do:'drag the slider to change the wait',on:'input'},
 {t:'See what is left for you',b:'The top bar is the member\u2019s gain. The next is what remains when you hear of it, and the last takes off your costs.',at:'.hb',art:'bars'},
 {t:'Count the lucky ones',b:'This imagines every member just flips a coin each year. Move the last slider to see how the number of lucky winners changes.',at:'.stats',art:'many'}]);

// Judging a company
Object.assign(LESSON_TIPS,{
statements:[
 {t:'Make something happen',b:'Each button is one event at a made-up company. Each starts fresh, so events do not add up.',at:'.seg',art:'tap',do:'tap any event'},
 {t:'Read what just happened',b:'This explains the event in words. Read it first, then look for the same story in the tables.',at:'.why',art:'read'},
 {t:'Follow the highlighted lines',b:'After you tap an event, the lines it changed are highlighted. Check profit here, then look for cash in the other two tables.',at:'.sheet',art:'checks'}],
moat:[
 {t:'Set how much profit is reinvested',b:'This is the share of profit put back into the business. Watch how far apart the two lines end.',at:SL(2),art:'slider',do:'drag the slider to change the share',on:'input'},
 {t:'Set how long the moat lasts',b:'After this many years, new investment earns only an ordinary return. Look for the bend in the moat line.',at:SL(3),art:'slider',do:'drag the slider to change the years',on:'input'},
 {t:'Compare the two endings',b:'Both boxes show yearly profit in year 25. The gap between them is what the lasting advantage added.',at:'.stats',art:'read'}],
multiples:[
 {t:'Add debt to one company',b:'The value of the whole business stays the same. Only the way it is paid for changes.',at:SL(2),art:'slider',do:'drag the debt slider',on:'input'},
 {t:'Watch both pairs of bars',b:'The first pair is P/E and the second is EV/EBITDA. See which pair moves apart when one company borrows more.',at:'.hb',art:'bars'},
 {t:'See what debt does to risk',b:'The last box shows how far the indebted company\u2019s shares fall if the business loses 20% of its value.',at:'.stats',art:'read'}],
dcf:[
 {t:'Enter a price',b:'The price is given as a multiple of one year of free cash flow. A higher one asks more of the future.',at:SL(1),art:'slider',do:'drag the slider to a higher price',on:'input'},
 {t:'Set the return you want',b:'This is the yearly gain you ask for. Move it slightly and see how much the growth needed changes.',at:SL(2),art:'slider',do:'drag the slider a little',on:'input'},
 {t:'Ask if the growth is believable',b:'The first box is the growth the price needs every year. The second shows how big the cash flow must be by year 10.',at:'.stats',art:'read'}],
redflags:[
 {t:'Name the trick',b:'Read the case above, then choose the problem that fits it. The clue it left appears once you choose.',at:'.opts',art:'choose'},
 {t:'Test profit against cash',b:'Enter profit, operating cash flow and total assets from a company\u2019s report. If they are too big for the sliders, divide all three by the same number.',at:'h3 + .ctl label:nth-of-type(2)',art:'slider',do:'drag the cash slider left and right',on:'input'},
 {t:'Read the warning level',b:'The ratio grows when profit runs ahead of cash. The second box puts it into words, but it is only a prompt to look closer.',at:'h3 ~ div .stats',art:'score'}],
tenk:[
 {t:'Set the time you have',b:'The plan below fits the most useful sections into your minutes. Faded sections are the ones to skip for now.',at:SL(1),art:'slider',do:'drag the slider to change the time',on:'input'},
 {t:'Open a section',b:'Tap any section, even a faded one, to learn what to look for in it. The minutes are a suggested reading time.',at:'.opts',art:'tap',do:'tap any section'},
 {t:'Read what to look for',b:'This line changes with the section you tap. Keep it beside you when you open a real filing.',at:'.why',art:'read'}]});
