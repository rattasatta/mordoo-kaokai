// 12-month fortune for 2027. Same order as months-data.js
export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const areas = [
  { id: 'money', name: 'Money', color: '#E6B54A',
    great: [
      { tag: 'Money rolls in', text: 'Unexpected money finds you: a bonus, side work, or something that sells for a great price.' },
      { tag: 'Full wallet', text: 'You clearly earn more than you spend. The best month of the year to start saving big.' },
    ],
    good: [
      { tag: 'Some to save', text: 'Money flows easily. Spend comfortably and still put some aside before you treat yourself.' },
      { tag: 'Paid back', text: 'Money you lent or put into something comes back, with a little extra.' },
    ],
    mid: [
      { tag: 'Breaking even', text: 'What comes in goes out. Track your spending and you will spot the leak.' },
      { tag: 'Slow and steady', text: 'Not a rich month, but saving a little every week leaves you smiling by the end.' },
    ],
    careful: [
      { tag: 'Watch the leaks', text: 'Small spends and shiny sales add up. Think twice before paying and do not co-sign for anyone.' },
      { tag: 'Do not lend', text: 'Someone asks to borrow or pitches a quick investment. Listen, but keep your wallet closed.' },
    ],
  },
  { id: 'work', name: 'Work', color: '#5AA9E6',
    great: [
      { tag: 'Spotted', text: 'Your work stands out to the people who matter. A promotion, a raise or a big project is close.' },
      { tag: 'New door opens', text: 'A new job offer or the project you have waited for arrives. Grab it, do not overthink.' },
    ],
    good: [
      { tag: 'Smooth sailing', text: 'Work goes to plan, the team clicks, and small problems get fixed before they grow.' },
      { tag: 'New skill', text: 'You pick up something new that becomes one of your strengths for years.' },
    ],
    mid: [
      { tag: 'Busy but fine', text: 'Lots lands at once. Sort it by priority, one thing at a time, and you get through.' },
      { tag: 'Cannot rush', text: 'Some things wait on other people. Stay calm and get ready in the meantime.' },
    ],
    careful: [
      { tag: 'Mind your words', text: 'Small things at work blow up easily. Do not vent in the group chat.' },
      { tag: 'Double-check', text: 'Tiny details cause mistakes. Proofread everything before you send it.' },
    ],
  },
  { id: 'love', name: 'Love', color: '#E87FA3',
    great: [
      { tag: 'Heart in bloom', text: 'Singles may meet the one. Couples get so sweet their friends get jealous.' },
      { tag: 'Secret admirer', text: 'Your charm is strong. Someone is watching, maybe closer than you think.' },
    ],
    good: [
      { tag: 'Warm and safe', text: 'Someone looks after you and gets you. Not flashy, but steady and easy.' },
      { tag: 'Talked it out', text: 'Something left unsaid finally gets talked through, and you grow closer.' },
    ],
    mid: [
      { tag: 'Steady', text: 'Love is calm with no big moments. Try something new together.' },
      { tag: 'Love yourself', text: 'A month for looking after yourself. Fill your own cup first and love follows.' },
    ],
    careful: [
      { tag: 'Moody', text: 'Feelings swing and small things turn into fights. Breathe before you reply.' },
      { tag: 'Not yet', text: 'Someone talks sweet but is not sincere. Take your time before you give your heart.' },
    ],
  },
  { id: 'health', name: 'Health', color: '#3F9A5C',
    great: [
      { tag: 'Full of energy', text: 'Strong body, energy to spare. A great time to start exercising or eating better.' },
      { tag: 'Looking good', text: 'Your self-care starts to show. That old shirt fits looser now.' },
    ],
    good: [
      { tag: 'Sleeping well', text: 'You get real rest, wake up bright, and your mood follows all month.' },
      { tag: 'Calm mind', text: 'Stress eases off, you relax, and your skin shows it.' },
    ],
    mid: [
      { tag: 'Do not overdo it', text: 'You can cope, but skip the late nights or your body collects the debt later.' },
      { tag: 'Drink water', text: 'The weather keeps changing. Stick to the basics: water, vegetables, medicine in your bag.' },
    ],
    careful: [
      { tag: 'Catch colds easily', text: 'Your immunity dips. Feel unwell and rest right away, do not push through.' },
      { tag: 'Watch your step', text: 'Your mind wanders. Mind stairs and slippery floors, and drive a little slower.' },
    ],
  },
  { id: 'luck', name: 'Luck', color: '#9B6FD0',
    great: [
      { tag: 'Lucky streak', text: 'Luck out of nowhere: raffle wins, prizes, and free things keep turning up.' },
      { tag: 'Helping hands', text: 'People help without being asked, and hard things suddenly get easy.' },
    ],
    good: [
      { tag: 'Little wins', text: 'Small good things every day: a parking spot, the train on time, a deal at your favourite place.' },
      { tag: 'A gift', text: 'Someone gives you something you love, or you get the thing you wanted at a better price.' },
    ],
    mid: [
      { tag: 'Earn it', text: 'Luck will not fall from the sky, but put in the work and it pays off better than expected.' },
      { tag: 'Right on time', text: 'Things arrive when they should. Do not push them to come early.' },
    ],
    careful: [
      { tag: 'Do not gamble', text: 'Chance is not on your side. Skip betting and risky bets on markets for now.' },
      { tag: 'Things go missing', text: 'Small things vanish: keys, earbuds, cards. Put them in the same place every time.' },
    ],
  },
  { id: 'travel', name: 'Travel', color: '#2FA5A0',
    great: [
      { tag: 'Far away', text: 'A long trip or the city you have dreamed of. This one becomes a best memory of the year.' },
      { tag: 'Dream trip', text: 'The trip you planned comes true: cheap tickets, a great stay, everything clicks.' },
    ],
    good: [
      { tag: 'Short getaway', text: 'A quick trip with people you love recharges you more than you expect.' },
      { tag: 'New spot', text: 'You find a hidden café or shop that becomes your new regular place.' },
    ],
    mid: [
      { tag: 'Stay home', text: 'You can travel, but it is more tiring than it is worth. Home is happy too.' },
      { tag: 'Plan ahead', text: 'Book early. Last-minute plans mean sold-out seats or high prices.' },
    ],
    careful: [
      { tag: 'Delays', text: 'Travel hits bumps: flights moved, heavy traffic. Leave plenty of extra time.' },
      { tag: 'Check your bag', text: 'Easy to forget something important: ID, passport, charger. Check twice before leaving.' },
    ],
  },
  { id: 'family', name: 'Family', color: '#E88D2A',
    great: [
      { tag: 'Good news at home', text: 'Happy news in the family: a new member, a celebration, or everyone together at last.' },
      { tag: 'Warm home', text: 'Things at home are the best they have been all year. Spend as much time together as you can.' },
    ],
    good: [
      { tag: 'Family dinner', text: 'You go home or share a meal with family, and the stories at the table fill you up.' },
      { tag: 'Their rock', text: 'You get to be there for someone at home, and they will remember it.' },
    ],
    mid: [
      { tag: 'Everyone is busy', text: 'Everyone is caught up in their own things. A quick check-in message is enough.' },
      { tag: 'Listen more', text: 'The older folks at home want to tell you things. Hear them out before you weigh in.' },
    ],
    careful: [
      { tag: 'Clashing views', text: 'Disagreements about money or big decisions. Cool down first, then talk.' },
      { tag: 'Look after elders', text: 'An older family member needs care. Call often and help them see a doctor.' },
    ],
  },
  { id: 'friends', name: 'Friends', color: '#C8102E',
    great: [
      { tag: 'Lucky friends', text: 'A friend invites you into something that lifts your life: work, a business, a new chance.' },
      { tag: 'New circle', text: 'You click with new people. Friendships that start this month last a long time.' },
    ],
    good: [
      { tag: 'Squad reunion', text: 'You see old friends at last and laugh until it hurts. Worth a whole month of rest.' },
      { tag: 'Backup arrives', text: 'When you get stuck, a friend steps in right away. Now you know who is real.' },
    ],
    mid: [
      { tag: 'Pick your plans', text: 'Too many invites wear you out. Go only to the ones that really matter.' },
      { tag: 'Me time', text: 'Wanting quiet this month is fine. Real friends will still be there.' },
    ],
    careful: [
      { tag: 'Loose lips', text: 'Do not share secrets easily. They may reach the wrong ears.' },
      { tag: 'Do not vouch', text: 'A friend asks for money or for you to vouch for them. You can say no politely.' },
    ],
  },
];

export const yearWords = [
  { min: 48, word: 'A golden year', text: 'Your luck runs high and good timing keeps coming. Be brave and grab it. You will remember this one.' },
  { min: 45, word: 'A rising year', text: 'More good than bad. What you worked for starts to bloom. Just watch out in a couple of months.' },
  { min: 0, word: 'A building year', text: 'A year for laying foundations. Things get better step by step, and your patience pays off next year.' },
];
