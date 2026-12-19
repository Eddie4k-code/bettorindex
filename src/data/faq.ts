export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSection {
  title: string;
  items: FaqItem[];
}

export const faqSections: FaqSection[] = [
  {
    title: 'Props',
    items: [
      {
        question: 'What do I see when I open a prop?',
        answer:
          'The recent hit rate, home and away clears, the game log, and the price at every book that posted that prop. NBA and MLB use the last 10, 30, and 60 games. NFL and college football use the last 3, 6, and 10.',
      },
      {
        question: 'What does the price history show?',
        answer:
          'On the prop, each book shows whether its number got better or worse. It is that book’s move on this prop, not a separate movers feed.',
      },
      {
        question: 'Which injuries show up on a prop?',
        answer:
          'Only injuries that matter for that prop, when we have a report. A batter prop can include the opposing pitcher. The section stays hidden when there is nothing notable.',
      },
    ],
  },
  {
    title: 'Game lines',
    items: [
      {
        question: 'What is on a game?',
        answer:
          'Moneyline, spread, and total, one market at a time. Each side shows the recent record and a featured price.',
      },
      {
        question: 'What do I see when I open one side?',
        answer:
          'The rest of the record and every book’s price for that side. A spread or moneyline adds the venue and the matchup. A total adds each team’s scoring average and how often this matchup went over.',
      },
    ],
  },
  {
    title: 'Parlays',
    items: [
      {
        question: 'How are the parlays built?',
        answer:
          'Same-book tickets of two or three legs for the sport you are on. Each leg shows its recent hit rate, and the card shows what $10 pays at that book’s price.',
      },
    ],
  },
  {
    title: 'The app',
    items: [
      {
        question: 'Is BettorIndex a sportsbook or a pick service?',
        answer:
          'Neither. You cannot deposit or place a bet in the app. Rankings and hit rates describe recent form and price. You decide what to do with them.',
      },
      {
        question: 'Which sports are covered?',
        answer: 'NBA, MLB, NFL, and college football.',
      },
      {
        question: 'Which books are covered?',
        answer:
          'A prop or a side lists every book that posted that number. Named books include DraftKings, FanDuel, BetMGM, Caesars, BetRivers, Fanatics, ESPN BET, Hard Rock Bet, and Bovada. Coverage varies by market.',
      },
      {
        question: 'How do I find one player?',
        answer:
          'Search by name, open that player, and see their upcoming props with hit rates and prices on both sides.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'The App Store download is free. The research requires BettorIndex Premium, weekly or monthly. The price and any trial are shown before you confirm.',
      },
      {
        question: 'Is there an Android app?',
        answer: 'Not yet. BettorIndex is on the App Store for iPhone.',
      },
    ],
  },
];

export const allFaqItems: FaqItem[] = faqSections.flatMap((section) => section.items);
