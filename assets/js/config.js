/* =====================================================================
   INVITATION CONFIG — the only file to edit for content.
   ===================================================================== */
window.INVITE = {
  bride: 'Trexene',
  groom: 'Simon',
  brideFull: 'Trexene Anne Galapon',
  groomFull: 'Simon Huber',
  monogram: 'T & S',

  /* the day (Ontario is on daylight time in October: UTC−04:00) */
  dateISO: '2027-10-16T16:00:00-04:00',
  endISO:  '2027-10-17T01:00:00-04:00',
  weekday: 'Saturday', month: 'October', day: '16', year: '2027', time: '4:00 PM',
  dateShort: 'October 16, 2027',
  dateDots: '10 · 16 · 2027',

  venue: 'Vieni Estates',
  address: '4553 Fly Rd, Lincoln, ON L3J 1Z9',
  venueArea: 'Lincoln, Ontario',
  mapsUrl: 'https://maps.app.goo.gl/69Y7UwC4LVhqGfUz8?g_st=ic',

  /* the day, hour by hour */
  programme: [
    ['4:00 PM', 'Ceremony', 'Please be seated a little before four'],
    ['4:30 PM', 'Cocktail hour', 'Drinks among the vines'],
    ['6:00 PM', 'Dinner', 'A long table, good wine and the people we love'],
    ['9:00 PM', 'After party', 'Dancing until midnight or 1 AM']
  ],

  dress: {
    code: 'Black Tie',
    ladies: { title: 'Ladies', text: 'A navy blue, floor-length dress', photo: 'dress-gown' },
    gentlemen: { title: 'Gentlemen', text: 'A black tuxedo is preferred, or a black suit with a black tie and a crisp white formal shirt', photo: 'dress-tux' },
    party: [
      { who: 'Bridal party', what: 'Sky blue, floor-length dress', color: '#A9CBE8' },
      { who: "Groom's party", what: 'Navy blue suit with a navy blue tie', color: '#1C2B4A' }
    ],
    avoid: [
      'Sneakers, beach sandals, lace-up-to-the-knee sandals or clunky platforms',
      'Mini dresses, casual slips or lightweight sundresses',
      'Extreme cut-outs or heavy club and party styling',
      'Competing high slits or plunging necklines',
      'Unnecessary belts for gentlemen',
      'Patterned shirts or non-formal colours where a crisp white formal shirt is expected'
    ]
  },

  gift: {
    lead: 'Your presence is the greatest gift of all.',
    text: 'If you wish to bless us further, we kindly ask for monetary gifts only. You may send an e-Transfer to the address below, or bring cash on the day.',
    email: 'galapon.huber@yahoo.com'
  },

  /* ---- 1 · THE SAVE THE DATE NEWSPAPER (…/save-the-date/), sent first ---- */
  newspaper: {
    name: 'The Wedding Post',
    style: 'antique',               // 'antique' (aged parchment) or 'classic' (cream paper)
    music: 'assets/media/hedwigs-theme.mp3',   // starts on the guest's first tap; '' for no music
    plates: ['front-1.jpg', 'front-2.jpg'],    // the front page photos that slowly change (files in assets/news/)
    photo: 'couple.jpg',                       // the front page photo of the classic style
    caption: 'Trexene and Simon, soon to be married.'
  },

  /* ---- 2 · THE INVITATION (…/), with the RSVP inside ---- */
  rsvpDeadline: '',                 // not decided yet. Add the date here, e.g. 'August 1, 2027', and the RSVP and its notice show it
  meals: [                          // [choice, the line under it]
    ['Chicken', 'Chicken marsala supreme'],
    ['Beef', 'Braised beef short rib'],
    ['Vegetarian', 'No meat or fish'],
    ['Vegan', 'No animal products']
  ],
  relationships: ['Spouse', 'Fiancé or fiancée', 'Partner', 'Boyfriend or girlfriend', 'Sibling', 'Parent', 'Son or daughter', 'Relative', 'Friend', 'Other'],

  /* the couple's photos: files in assets/photos/ (name-700, name-1400 and name-full) */
  portrait: ['glacier', 'Trexene and Simon kissing beside a glacier lake'],
  photos: [
    ['ridge', 'Trexene and Simon on a mountain ridge in the sun', 'wide'],
    ['garden', 'Trexene and Simon kissing above a formal garden', 'tall'],
    ['aurora', 'Trexene and Simon under the northern lights', 'tall'],
    ['cave', 'Trexene and Simon in helmets inside a cave', 'half'],
    ['selfie', 'Trexene and Simon smiling among rocky peaks', 'half']
  ],

  /* ---- 3 · THE WEDDING GUIDE (…/guide/): stays, travel, good to know ---- */
  guide: {
    stayLead: 'October is harvest season in wine country, so please book early. Ask each hotel for its current rates.',
    stays: [
      { name: 'Vieni Estates', here: true, text: 'A few suites on the wedding estate itself. Ask the winery early about availability.', address: '4553 Fly Rd, Lincoln, ON', phone: '905-563-6521', web: 'https://vieni.ca' },
      { name: 'Inn On The Twenty', text: 'A boutique hotel in Jordan Village, with its own restaurant and wineries close by.', address: '3845 Main Street, Jordan, ON L0R 1S0', phone: '905-562-5336', web: 'https://www.vintage-hotels.com/innonthetwenty/' },
      { name: 'The Casablanca Hotel', text: 'Near Lake Ontario in Grimsby, with an indoor pool, a restaurant and free parking.', address: '4 Windward Drive, Grimsby, ON L3M 4E8', phone: '905-309-7171' },
      { name: 'Quality Inn & Suites Grimsby', text: 'A simpler choice just off the highway, with an indoor pool and breakfast.', address: '11 Windward Drive, Grimsby, ON L3M 4E9', phone: '905-309-8800', web: 'https://www.choicehotels.com/ontario/grimsby/quality-inn-hotels/cnc01' }
    ],
    travelLead: 'The winery is in the countryside above Beamsville, so a car is the easiest way to come.',
    travel: [
      { title: 'Flying in', text: 'Toronto Pearson (YYZ) has the most flights. Hamilton (YHM) is smaller. Buffalo Niagara (BUF) is in the United States, so you would cross the border by land.', links: [['Route from Toronto Pearson','from:Toronto Pearson International Airport'],['Route from Hamilton','from:John C. Munro Hamilton International Airport'],['Route from Buffalo','from:Buffalo Niagara International Airport']] },
      { title: 'By car', text: 'From Toronto, take the QEW toward Niagara. Traffic can be heavy, so allow extra time and aim to arrive before the 4:00 PM ceremony.', links: [['Route from downtown Toronto','from:Union Station, Toronto']] },
      { title: 'By train or bus', text: 'GO Transit route 12 connects Toronto Union with Niagara and stops at Ontario St. at the QEW in Beamsville. GO trains also stop in St. Catharines. You will need a taxi or a ride for the last part.', links: [['Plan with GO Transit','https://www.gotransit.com']] },
      { title: 'Going home', text: 'The party runs until midnight or 1:00 AM. Please book your ride home ahead of time, or choose a driver who will not be drinking.' }
    ],
    know: [
      ['Who is invited?', 'Your invitation is for the names written on it. If it includes a plus one, the RSVP will ask you about them.'],
      ['What should I wear?', 'Black tie. Ladies, a navy blue, floor-length dress. Gentlemen, a black tuxedo or a black suit with a black tie. The invitation has the full dress code.'],
      ['Will it be cold?', 'Mid-October evenings in Niagara can be chilly, and part of the day may be outdoors. Bring a wrap or a coat.'],
      ['Do I need a visa for Canada?', 'It depends on your passport. Philippine passport holders who fly in may qualify for an eTA if they had a Canadian visitor visa in the past 10 years or now hold a valid US nonimmigrant visa. Otherwise, a visitor visa is needed. Entering by land also needs a visitor visa. Please check early, because rules can change.', ['Check on the official Government of Canada site', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html']],
      ['What about gifts?', 'Your presence is the greatest gift of all. If you wish to bless the couple further, the invitation has the details.']
    ]
  },

  /* Google Apps Script web app URL (ends in /exec). Empty = preview mode, nothing is saved. */
  scriptUrl: '',

  music: 'assets/media/music.mp3'
};
