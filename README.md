# Finding an edge

An interactive investing course for people who learn by doing. 49 lessons cover types of investing, insider buying, company analysis, technical analysis, arbitrage, options and risk. Each has a chart to work with, a decision to make and a short quiz.

It also includes nine tools and twelve practice games.

- **Insider filings explorer:** shows what company insiders reported buying, why people look at it and what it cannot tell you. A separate experiment lets you test a rule on a past, invented group.
- **Chart lab:** draws indicators and tests a trading rule against simply holding, with recent years hidden until you finish tuning.
- **Deal calculator:** turns a takeover price into the odds the market sees.
- **Trade journal:** asks for your reasoning before a trade, then shows how each kind of idea has turned out so far.
- **Practice market:** hides a chart's name and dates, lets you trade it week by week, then compares your timing with the same moves made at other times.
- **Options builder:** combines up to four parts and shows gains, losses, break-evens and the effect of time and volatility.
- **Portfolio lab:** blends funds and shows the falls, the waits and which part caused the risk.
- **Long-run calculator:** shows a range of results for regular saving after fees and inflation.
- **Review:** brings back questions from finished lessons at growing intervals.

In the games you decide first, then see what happened. Scores reward the decision and not the luck, and six of the games replay your choices or your plan many times to show the difference:

- **Accounts detective:** find the company in trouble from three years of accounts.
- **What's priced in?** Work out the future a share price already assumes.
- **Short squeeze:** be right about a company and still lose money.
- **Bet size game:** see how an edge disappears when you bet too much.
- **Crash simulator:** write a plan, live through a fall, then compare the two.
- **How sure are you?** Test whether your 90% ranges are wide enough.
- **Trading desk:** fill orders in a moving market, including one that opens far below your stop.
- **Fool yourself:** search for a trading rule until luck looks like skill.
- **Arbitrage hunt:** find the price gap that is still there after costs.
- **Spot the scam:** sort messages and mark what gave them away.
- **Rate shock:** predict which investments move most when rates change.
- **Twelve takeovers:** judge odds and stakes when one failure can erase many gains.

**For education only. Not investment advice. Not affiliated with the SEC.**

## Run it

You need Python 3.9 or newer. There is nothing to install.

    python3 tools/sample_data.py
    python3 -m http.server 8000

Then open http://localhost:8000.

## Where the data comes from

- **Prices are invented.** `tools/sample_data.py` builds a made-up market with made-up companies. It is numbered in years, not calendar dates, so nobody mistakes it for a track record. Free price sources do not allow republishing, and an invented market does not have that problem.
- **Insider filings** come from the SEC's public [insider transactions data sets](https://www.sec.gov/data-research/sec-markets-data/insider-transactions-data-sets). `tools/sec_insiders.py` turns one into `public/insiders.json`, uses corrected filings where it can match them, links every purchase to its filing and leaves out people's names. Without that file, the explorer uses invented filings and says so.
- **Interest rates** in one lesson are real, from the [US Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve) (`tools/treasury.py`).
- **Facts about real companies** in the lessons are real. Most are dated and link to a filing, a study or a news report.
- **Questions in "How sure are you?"** are real facts, each with a linked source, or plain arithmetic. Everything else in the games is invented.

Run `tools/sample_data.py --force` after changing anything in `public/`.

## Rules for new lessons

- Explain; never recommend. No "buy", "sell" or "top picks", and no ranking of current companies.
- No promised results. Show costs, losses and when an idea fails.
- Real people appear only as a public record describes them, by role where possible, with a link. Never suggest wrongdoing that a court or regulator has not established.
- Every figure about the real world needs a date and a source that allows it to be quoted.

## How it works

- Plain HTML, CSS and JavaScript, with no framework or build step. Charts are drawn as SVG in `js/charts.js`.
- **Lessons:** each is a `LESSON({...})` call in `js/lessons/`, listed in `js/syllabus.js`. `js/dates.js` says what data each lesson uses and from when.
- **Games:** each is a `GAME({...})` call in `js/games/`, built on `js/games/play.js`. The page, card and lesson links follow from it.
- **Backtests** only act on the day after a signal, so they cannot use information early.
- **Progress** stays in the reader's browser. There are no accounts and no tracking. Readers can back up and restore it.
- **Claude:** the site holds no API key. Readers take a ready-made question to their own Claude account.
- **Offline:** `sw.js` keeps a copy of the site, and browsers can install it as an app.

## Tests

    python3 tests/test_sec_insiders.py
    python3 tests/test_build_site.py
    node tests/site.test.js

## Publish

In Settings > Pages, set Source to "GitHub Actions". Then open Actions > Test and publish > Run workflow. `tools/build_site.py` collects the files and stops if the data is not the invented market.

## Found a mistake?

Open an issue with the page and what looks wrong. If it concerns a real person or company, please link to the source.

## Credits and licenses

- **Font:** Libre Franklin, copyright The Libre Franklin Project Authors, SIL Open Font License 1.1 (`fonts/OFL.txt`). Keep that file next to the font.
- **Random numbers:** the repeatable generator is Mulberry32 by Tommy Ettinger, dedicated to the public domain (CC0 1.0).
- **Data:** SEC filings, which the SEC says may be copied and redistributed, and US Treasury interest rates. Neither agency has reviewed or approved this project.
- **Names:** S&P 500, Dow Jones, Nasdaq, VIX, Claude and other names belong to their owners and are used only to describe them.
- **This project's own code, lessons and drawings:** no open-source license has been chosen yet, so the usual copyright applies. Please ask before reusing them elsewhere.
