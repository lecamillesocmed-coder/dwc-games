/* VERSION: Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) */
/* Seasonal events for Little Pawsworth. Each runs between its start and end dates (the player's own date).
   To preview an event before it starts, add ?preview=EVENT-ID to the game's address, e.g. ?preview=ny2027 */
var SFV_EVENTS = [
  {
    id: 'ny2027',
    start: '2026-12-26',
    end: '2027-01-07',
    title: 'His New Year Resolutions',
    eyebrow: 'New Year 2027 &middot; until 7 January',
    intro: 'I have made five resolutions for 2027. I intend to keep every one of them, in my own way. You will help.',
    waiting: 'Finish your first steps and I shall tell you my resolutions. They are very good ones.',
    finished: 'Five resolutions. I kept none of them, and you kept all five. I have decided to allow this. Happy New Year.',
    badge: 'Seen Into 2027',
    steps: [
      {
        name: 'I Shall Exercise',
        text: 'I shall exercise. By which I mean I shall watch Jeremy exercise, from the window seat. Bring toys, so that I can supervise.',
        need: [{ lvl: 1, need: { mouse: 2 } }, { lvl: 2, need: { mouse: 2, catnip: 2 } }],
        coins: 30, deco: 'lanterns', decoText: 'Lanterns now hang at the cottage door.'
      },
      {
        name: 'I Shall Eat Less',
        text: 'I shall eat less. Smaller meals, served more often, starting immediately.',
        need: [{ lvl: 1, need: { catnip: 4 } }, { lvl: 2, need: { tuna: 2 } }],
        coins: 30, deco: 'bunting', decoText: 'New Year bunting now runs across the village.'
      },
      {
        name: 'I Shall Be Kinder to the Cats on the Wall',
        text: 'I shall be kinder to the cats on the wall. Dame Winifred may have a sprig of catnip. One. I am not made of catnip.',
        need: [{ lvl: 1, need: { catnip: 3, mouse: 1 } }, { lvl: 2, need: { fish: 3, mouse: 1 } }],
        coins: 30, deco: 'hat', decoText: 'He has agreed to wear a party hat. Briefly. Do not mention it.'
      },
      {
        name: 'I Shall Learn Something New',
        text: 'I shall learn something new. I have already learnt to open the treat cupboard. Lorraine has learnt to lock it. We are both growing.',
        need: [{ lvl: 1, need: { mouse: 3 } }, { lvl: 2, need: { tuna: 2, mouse: 1 } }, { lvl: 3, need: { supper: 1 } }],
        coins: 30, deco: 'fireworks', decoText: 'Fireworks now light up the sky over Little Pawsworth.'
      },
      {
        name: 'I Shall Let Jeremy Have the Middle of the Sofa',
        text: 'I shall let Jeremy have the middle of the sofa. On reflection, no. But he may sit near it, if he brings tribute.',
        need: [{ lvl: 1, need: { mouse: 2, catnip: 3 } }, { lvl: 2, need: { tuna: 2, mouse: 2 } }],
        coins: 60, deco: null, decoText: ''
      }
    ]
  }
];
