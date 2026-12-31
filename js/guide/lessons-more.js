// Tutorial steps. The format is explained at the top of guide.js.
Object.assign(LESSON_TIPS,{
// Technical analysis
trend:[
 {t:'Read the two charts',b:'Both use the same daily moves, so they start and end at the same level. Slide a finger along a line to read each day.',at:'.chart',art:'chart'},
 {t:'See the same line as numbers',b:'The table lists prices at regular steps, with the first day set to 100. It can help you compare the swings in the two charts.',at:'.asTable summary',art:'read',do:'open the table under this chart'},
 {t:'Pick the original',b:'There is one button like this for each chart. After you choose, you see which was real and your score so far, and you can ask for another pair.',at:'.two .btn',art:'choose'}],
ma:[
 {t:'Choose what to test',b:'The same rule runs on the price history you pick here. Notice how much the result changes from one to the next.',at:'.seg',art:'tap',do:'choose a different one',on:'click'},
 {t:'Change the fast average',b:'Fewer days makes the average react sooner. Watch the number of trades and the return per year in the results below.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to a new number of days',on:'input'},
 {t:'Compare the rule with holding',b:'The first two boxes show the return per year, with the worst drop in brackets. Compare both numbers, not only the return.',at:'.stats',art:'chart'}],
mom:[
 {t:'Set how far back to look',b:'Each month the test ranks companies by their gain over this many months. Move it and see how the winners line and the losers line change.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to a shorter or longer look back',on:'input'},
 {t:'Hold fewer or more companies',b:'With only a few companies, one big mover can decide the result. With more, both lines usually stay closer to the whole group.',at:'.ctl label:nth-child(2)',art:'many',do:'drag the slider and compare the three results',on:'input'},
 {t:'Compare three results',b:'These show what the same starting money became with recent winners, recent losers, and every company held equally.',at:'.stats',art:'bars'}],
osc:[
 {t:'Switch the indicator',b:'RSI and MACD appear in a second chart under the price. Bollinger Bands are drawn around the price itself.',at:'.seg',art:'tap',do:'press all three, then go back to RSI',on:'click'},
 {t:'Move to another year',b:'With RSI selected, slide through the years and check what the price did after RSI crossed one of its dashed lines. It does not always turn.',at:'.ctl label:nth-child(1)',art:'chart',do:'drag the slider to a different year',on:'input'},
 {t:'Change the days used',b:'Fewer days makes RSI jump around more, and makes the bands react faster. This slider does nothing for MACD, which stays at its usual settings.',at:'.ctl label:nth-child(2)',art:'slider',do:'drag the slider to the left',on:'input'}],
meanrev:[
 {t:'Choose how big a dip counts',b:'A larger fall gives fewer cases to learn from. Watch the number of dips found as you move it. If none are left, go back to a smaller fall.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to a deeper fall',on:'input'},
 {t:'Choose how long to hold',b:'This sets how many trading days pass before the result is measured. Dips and normal periods both use this length.',at:'.ctl label:nth-child(2)',art:'slider',do:'drag the slider to a longer hold',on:'input'},
 {t:'Compare dips with normal times',b:'Check how often the price rose after a dip against how often it rose in any normal period. Then look at the worst result.',at:'.stats',art:'bars'}],
backtest:[
 {t:'Choose where new data starts',b:'The test picks its best rule using only prices before this point. Everything after it is new to the rule.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to another year',on:'input'},
 {t:'See if the winner stays on top',b:'Compare the best pair in the first period with the same pair afterwards. The last box shows where it ranked among all pairs on new data.',at:'.stats',art:'score'},
 {t:'Try another price history',b:'A new choice runs the whole search again. Look at which pair of averages wins this time.',at:'.seg',art:'tap',do:'choose a different one',on:'click'}],
// Arbitrage
pure:[
 {t:'Arrive later',b:'The gap shrinks while you wait. This slider sets how many thousandths of a second pass before your order arrives.',at:'.ctl label:nth-child(4)',art:'slider',do:'drag the slider to the left, then to the right',on:'input'},
 {t:'See what you keep',b:'Your profit is the gap left when you arrive, minus the trading costs on both sides. It can fall below zero.',at:'.stats',art:'bars'},
 {t:'Change how long gaps last',b:'More fast rivals means gaps close sooner. In the chart below, watch where the profit line crosses the break even line.',at:'.ctl label:nth-child(5)',art:'chart',do:'drag the slider to the right',on:'input'}],
merger:[
 {t:'Pick the day you buy',b:'The chart shows prices only up to that day, next to the offer. A price further below the offer means a larger gain if the deal closes.',at:'.ctl label:nth-child(1)',art:'chart',do:'drag the slider to another day',on:'input'},
 {t:'Guess the price if it fails',b:'Nobody knows this number, so try a few. It changes both the loss if the deal fails and the chance of closing that the price implies.',at:'.ctl label:nth-child(3)',art:'slider',do:'drag the slider and watch those two boxes',on:'input'},
 {t:'Reveal the ending last',b:'Settle on a day and a guess first. This button then shows the rest of the chart and the result from the day you bought.',at:'.btn.primary',art:'tap'}],
pairs:[
 {t:'Choose a pair',b:'Each button tests the same rule on two similar companies. Look at whether the gap keeps coming back to the middle.',at:'.seg',art:'tap',do:'choose a different pair',on:'click'},
 {t:'Set when to enter',b:'A higher number waits for a more unusual gap, so there are usually fewer trades. The dashed lines on the gap chart move with it.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to the right',on:'input'},
 {t:'Check the result after costs',b:'These boxes show what the starting money became, how many trades it took, and how many closed at a gain.',at:'.stats',art:'score'}],
cef:[
 {t:'Choose a fund',b:'Its line shows the gap between the price and what the fund holds. Below zero, the price is lower than the contents.',at:'.seg',art:'tap',do:'choose a different fund',on:'click'},
 {t:'Set your trigger',b:'The test counts every week when the discount was at least this large. A dashed line marks your level. If a box says never happened, choose a smaller discount.',at:'.ctl label',art:'slider',do:'drag the slider to another discount',on:'input'},
 {t:'Compare with a typical year',b:'One box shows the typical year after your trigger was met. The box after it shows the typical year overall. The difference is what matters.',at:'.stats',art:'bars'}],
spin:[
 {t:'Pick one of four spin-offs',b:'The chart compares the new company with the market. Both lines start from the same level on the day you buy.',at:'.seg',art:'tap',do:'choose a different company',on:'click'},
 {t:'Wait before buying',b:'This moves your buying day to later weeks after the split. Watch how much the result depends on when you start.',at:'.ctl label',art:'slider',do:'drag the slider to a later week',on:'input'},
 {t:'Look at the first 26 weeks',b:'The last box always measures the first 26 weeks after the split, so it stays the same when you change your waiting time.',at:'.stats',art:'bars'}],
// Options
payoff:[
 {t:'Choose one of six positions',b:'Each one draws a different profit line below, with one sentence on what it gains from and what can go wrong.',at:'.seg',art:'tap',do:'press another position',on:'click'},
 {t:'Move the strike',b:'The bend in the line sits at the strike. For a call or put on its own, the price where you break even moves with it. If you also own the stock, it may not.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to the right',on:'input'},
 {t:'Choose where the stock ends',b:'A dashed line on the chart marks your choice, and the first box shows your profit or loss on 100 shares.',at:'.ctl label:nth-child(3)',art:'chart',do:'drag the slider from one end to the other',on:'input'}],
iv:[
 {t:'Move the stock',b:'This is how far the stock jumps or falls after the news. Look for the point where the result changes from a loss to a gain.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider slowly to the right',on:'input'},
 {t:'Change IV after the news',b:'The closer this is to IV before, the less value the option loses overnight. Watch the line in the chart move up or down.',at:'.ctl label:nth-child(3)',art:'chart',do:'drag the slider to the right',on:'input'},
 {t:'Add a put',b:'With a call and a put, a big move either way can help, but you pay for two options. Compare what you pay before and after.',at:'.seg',art:'tap',do:'press the second button',on:'click'}],
parity:[
 {t:'Change the call price',b:'The call is part of the first package only. Moving its price changes that total and leaves the other alone. Look for the price where the two match.',at:'.ctl label:nth-child(3)',art:'slider',do:'drag the slider to a new price',on:'input'},
 {t:'Compare the two totals',b:'One bar is the call plus cash and the other is the put plus the share. When they match, there is nothing to collect.',at:'.hb',art:'bars'},
 {t:'Read how to lock in the gap',b:'This box says which package to buy, which to sell, and what is left per share before costs. It changes with every slider.',at:'.why',art:'read'}],
'income-opt':[
 {t:'Change the start year',b:'The fund that sells calls and the plain market fund are compared from this year on. Look at both the return and the worst drop.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to a later year',on:'input'},
 {t:'Move the strike',b:'This part shows a single trade. The covered call line goes flat above the strike, so a higher strike leaves more room for gains.',at:'.ctl ~ .ctl label:nth-child(1)',art:'chart',do:'drag the slider to the right',on:'input'},
 {t:'Change the premium',b:'A larger premium lifts the whole line by the same amount. On the left side of the chart, see how much of a big loss it covers.',at:'.ctl ~ .ctl label:nth-child(2)',art:'slider',do:'drag the slider to the right',on:'input'}],
earnings:[
 {t:'Read the chart up to the report',b:'100 is the close before the report. The line stops at the first close after it. Slide a finger along it to read each day.',at:'.chart',art:'chart'},
 {t:'See the same line as numbers',b:'The table lists prices from the days before the report up to the first close after it. The last row is the reaction you are judging.',at:'.asTable summary',art:'read',do:'open the table'},
 {t:'Choose up or down',b:'Your choice reveals the next 60 trading days and updates your score. Then a button brings the next report.',at:'.row',art:'choose'}],
lever:[
 {t:'Move the start year',b:'Compare the box for three times the plain fund with the box for the 3x fund. They are often far apart, in either direction.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to another year',on:'input'},
 {t:'Change the length',b:'The longer the period, the more the path matters. Also watch the worst drop in the name of the 3x box.',at:'.ctl label:nth-child(2)',art:'chart',do:'drag the slider to show more years',on:'input'},
 {t:'Shake a flat market',b:'Here the index rises one day and falls by the same percent the next. Bigger swings cost the 2x and 3x funds much more than the index.',at:'.ctl ~ .ctl label:nth-child(1)',art:'slider',do:'drag the slider to the right',on:'input'}],
// Risk and running your money
accounts:[
 {t:'Set your tax rate now',b:'Read the dollar amounts, because the bars rescale. All of them change except Traditional, which is taxed later.',at:'.ctl label:nth-child(4)',art:'slider',do:'drag the slider and watch the amounts',on:'input'},
 {t:'Set your tax rate later',b:'This changes only the Traditional amount. Try it above and below your rate now, and compare the first two.',at:'.ctl label:nth-child(5)',art:'bars',do:'drag the slider to a different rate',on:'input'},
 {t:'Look up the yearly limits',b:'This table lists how much can go into each account in a year, and some income levels where the rules change.',at:'.asTable summary',art:'read',do:'open the table',on:'click'}],
orders:[
 {t:'Pick a busy or a quiet stock',b:'The rows below are shares for sale, cheapest first. A quiet stock has fewer shares in each row and bigger steps in price.',at:'.seg',art:'tap',do:'switch between the two stocks',on:'click'},
 {t:'Switch to a limit order',b:'A limit order skips every row above your highest price, so you may get fewer shares than you asked for.',at:'.seg + .seg',art:'choose',do:'press the limit order button',on:'click'},
 {t:'Make the order bigger',b:'Colored rows are the ones you buy from. Press market order again first. Then a bigger order moves into higher rows, and the average price and the cost rise.',at:'.ctl label:nth-child(1)',art:'slider',do:'press market order, then drag right',on:'input'}],
size:[
 {t:'Change the size of each bet',b:'The odds stay the same and only the size changes. Watch the typical result and how many people ended below $500.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider slowly to the right',on:'input'},
 {t:'Deal new luck',b:'This replays all the bets with new random results and the same settings. See which numbers barely move and which jump around.',at:'.btn.small',art:'many',do:'press the button a few times',on:'click'},
 {t:'Read the results',b:'The first two boxes depend only on the odds. The last two show what happened to the 200 people, so they also depend on size and luck.',at:'.stats',art:'score'}],
corr:[
 {t:'Choose two investments',b:'Everything below is worked out again for the pair you choose. A correlation near 1 means they mostly moved together.',at:'.form',art:'choose',do:'choose something else in one of the lists',on:'change'},
 {t:'Mix them',b:'This sets how much goes into the second one. Compare the swings of the mix with the swings of each one alone.',at:'.ctl label',art:'slider',do:'drag the slider from one end to the other',on:'input'},
 {t:'Check the worst drop',b:'The last box shows how far the mix fell at its worst. Further down, a second chart shows how the correlation changed over time.',at:'.stats',art:'chart'}],
bias:[
 {t:'Check where you stand',b:'These boxes show which decision you are on, your money now, and what the market did in the last three months.',at:'.stats',art:'read'},
 {t:'Follow the market so far',b:'The chart above grows by three months after each decision and never shows what comes next. This table holds the same values.',at:'.asTable summary',art:'chart',do:'open the table'},
 {t:'Decide: market or cash',b:'Each press moves you three months ahead and cannot be undone. After the tenth, you see your result next to staying in the whole time.',at:'.row',art:'choose'}],
cycle:[
 {t:'Guess, then choose a period',b:'Name the sectors you expect at the top and bottom first. The boxes below then show the best, the worst and the change in interest rates.',at:'.seg button:nth-child(2)',art:'tap',do:'make a guess, then press this period',on:'click'},
 {t:'Compare the sectors',b:'The bars run from the best sector to the worst. A long bar can be a big rise or a big fall, so check the sign of the number too.',at:'.hb',art:'bars'}],
thesis:[
 {t:'Tick what you have found',b:'Each item moves the chance a little. Four of them raise it, and the red flag lowers it.',at:'.opts',art:'checks',do:'turn one or two items on or off',on:'click'},
 {t:'Set how much signals overlap',b:'Signals that say the same thing should count for less. All the way to the right, your evidence no longer changes the base rate.',at:'.ctl label:nth-child(2)',art:'slider',do:'drag the slider to the right',on:'input'},
 {t:'Weigh the gain against the loss',b:'A smaller gain means you must be right more often. Watch the break-even chance and compare it with the bar for your evidence.',at:'.ctl label:nth-child(3)',art:'slider',do:'drag the slider to the left',on:'input'}],
scams:[
 {t:'Test a promised return',b:'A daily return sounds small. The boxes below show what it adds up to over a year, and what $1,000 would turn into.',at:'.ctl label:nth-child(1)',art:'slider',do:'drag the slider to the left and right',on:'input'},
 {t:'Judge the five messages',b:'Read each message and choose one of these. You see the reason right away, then a button brings the next one.',at:'.opts',art:'choose'}]
});
