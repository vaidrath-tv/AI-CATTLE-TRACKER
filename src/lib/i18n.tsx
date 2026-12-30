import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'kn';

const STORAGE_KEY = 'cattlecare_lang';

export interface Translations {
  // Brand & Nav
  brand: string;
  brandSub: string;
  nav: {
    home: string;
    monitor: string;
    dashboard: string;
    protection: string;
    awareness: string;
    reports: string;
  };
  ctaLiveMonitor: string;
  openMenu: string;
  closeMenu: string;

  // Footer
  footerDesc: string;
  footerProjectTag: string;
  footerPlatform: string;
  footerTakeAction: string;
  footerActionDesc: string;
  footerCampaignLink: string;
  footerCopyright: string;
  footerDisclaimer: string;

  // Common
  severity: { high: string; medium: string; low: string };
  severitySuffix: string;
  refresh: string;
  justNow: string;
  minAgo: (n: number) => string;
  hrAgo: (n: number) => string;
  dAgo: (n: number) => string;
  dash: string;
  zoneNotRecorded: string;
  zoneUnknown: string;
  unknownAnimal: string;
  notRecorded: string;
  match: string;
  acknowledged: string;
  awaitingOwner: string;
  buzzerSounded: string;
  plastic: string;
  fodder: string;
  normalFeed: string;
  safe: string;
  alertLabel: string;
  logged: string;

  // Home page
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroBody: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroChips: string[];
    previewBand: string;
    previewCowName: string;
    previewZone: string;
    previewStatus: string;
    previewStats: { label: string; value: string }[];
    previewBuzzerTitle: string;
    previewBuzzerBody: string;
    previewAlertTitle: string;
    previewAlertMessage: string;
    previewBatteryNote: string;

    problemEyebrow: string;
    problemTitle: string;
    problemP1: string;
    problemP2: string;
    stats: { value: string; label: string; source: string }[];
    problemCards: { title: string; body: string }[];

    howEyebrow: string;
    howTitle: string;
    howSubtitle: string;
    howSteps: { title: string; body: string }[];

    signalsEyebrow: string;
    signalsTitle: string;
    signalsSubtitle: string;
    signals: { title: string; body: string }[];
    tableHeaders: [string, string, string, string];
    tableRows: [string, string, string, string][];
    signalsFootnote: string;

    notesEyebrow: string;
    notesTitle: string;
    notesSubtitle: string;
    notesTags: string[];
    notesCards: { title: string; body: string }[];

    bottomTitle: string;
    bottomBody: string;
    bottomPrimary: string;
    bottomSecondary: string;
  };

  // Monitor page
  monitor: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pairBandBtn: string;
    pairTitle: string;
    pairDesc: string;
    fieldBandId: string;
    fieldCowName: string;
    fieldEarTag: string;
    fieldOwner: string;
    fieldZone: string;
    pairSubmit: string;
    pairErrorGeneric: string;
    pairSuccess: (cow: string, id: string) => string;

    kpiPaired: string;
    kpiBuzzing: string;
    kpiOpen: string;
    bandsInField: string;
    bandsInFieldSub: string;
    analyticsLink: string;
    noBandsTitle: string;
    noBandsBody: string;

    tagPrefix: string;
    batterySuffix: string;
    lastReading: string;
    noReadingYet: string;
    buzzerAlertBanner: string;
    testReadingLabel: string;
    btnPlastic: string;
    btnNormalFeed: string;
    btnSilence: string;

    ownerAlertsTitle: string;
    ownerAlertsSub: string;
    openSuffix: string;
    noAlertsTitle: string;
    noAlertsBody: string;
    btnSeen: string;
    demoNote: string;

    toastPlastic: (cow: string) => string;
    toastFeed: (cow: string) => string;
    toastSilenced: (cow: string) => string;
  };

  // Dashboard page
  dashboard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    kpis: {
      bands: { label: string; note: string };
      total: { label: string; note: string };
      open: { label: string; note: string };
      today: { label: string; note: string };
      buzzing: { label: string; note: string };
    };
    trendTitle: string;
    trendSub: string;
    alertsSeriesName: string;
    severityTitle: string;
    severitySub: string;
    noDetectionsYet: string;
    zonesTitle: string;
    zonesSub: string;
    noLocationData: string;
    detectionsAcrossAll: (count: number) => string;
    latestAlertsTitle: string;
    latestAlertsSub: (shown: number, total: number) => string;
    allReportsLink: string;
    emptyTitle: string;
    emptyBody: string;
    tableHeaders: {
      cow: string;
      band: string;
      zone: string;
      severity: string;
      confidence: string;
      when: string;
      ownerAlert: string;
    };
    statusAcknowledged: string;
    statusWaiting: string;
  };

  // Protection page
  protection: {
    eyebrow: string;
    title: string;
    body: string;
    chips: string[];
    vetAlt: string;

    insideEyebrow: string;
    insideTitle: string;
    steps: { title: string; body: string }[];

    signsEyebrow: string;
    signsTitle: string;
    signsBody: string;
    signs: string[];

    preventionEyebrow: string;
    preventionTitle: string;
    preventionCards: { title: string; body: string }[];

    wasteEyebrow: string;
    wasteTitle: string;
    wasteBody: string;
    wasteTip: string;
    recommendations: string[];

    honestNoteTitle: string;
    honestNoteBody: string;
    ctaAwareness: string;
    preventionMotto: string;
  };

  // Awareness page
  awareness: {
    eyebrow: string;
    title: string;
    subtitle: string;
    postersTitle: string;
    postersSub: string;
    postersBadge: string;
    posters: { kicker: string; title: string; body: string; alt: string }[];
    pillars: { title: string; body: string }[];
    tipsEyebrow: string;
    tipsTitle: string;
    tips: { title: string; body: string }[];
    bottomTitle: string;
    bottomBody: string;
    bottomPrimary: string;
    bottomSecondary: string;
  };

  // Reports page
  reports: {
    eyebrow: string;
    title: string;
    subtitle: string;
    savedTitle: string;
    savedCount: (n: number) => string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    bandPrefix: string;
    btnPdf: string;
    labelDetected: string;
    labelConfidence: string;
    labelBuzzer: string;
    buzzerYes: string;
    buzzerNo: string;
    labelOwner: string;
    sensorHeading: string;
    chewPressure: string;
    salivaMoisture: string;
    neckTemp: string;
    ownerAlertHeading: string;
    acknowledgedAt: (date: string) => string;
    waitingOwner: string;
    nextStepsHeading: string;
    nextSteps: Record<'high' | 'medium' | 'low', string[]>;
    footnote: string;
    toastDownloaded: string;
    toastDownloadError: string;
  };

  // Dynamic message localizers
  alertMessage: (deviceId: string, cowName: string, zone: string) => string;
  readingPaired: string;
  readingNormal: (conf: number) => string;
  readingPlastic: (conf: number) => string;
  readingSilenced: string;
}

const en: Translations = {
  brand: 'CattleCare AI',
  brandSub: 'Plastic waste monitoring',
  nav: {
    home: 'Home',
    monitor: 'Live Monitor',
    dashboard: 'Dashboard',
    protection: 'Cattle Protection',
    awareness: 'Awareness',
    reports: 'Reports',
  },
  ctaLiveMonitor: 'Live monitor',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',

  footerDesc:
    "A neck-band monitoring platform: the band reads the animal's chewing, buzzes the moment it finds plastic, and tells the owner here on the website.",
  footerProjectTag:
    'College project · Plastic Waste Consumption by Free-Roaming Urban Dairy Cattle',
  footerPlatform: 'Platform',
  footerTakeAction: 'Take action',
  footerActionDesc:
    'Report a plastic hotspot in your street, keep cattle away from open waste, and push for segregated collection.',
  footerCampaignLink: 'Join the clean-streets campaign',
  footerCopyright: 'CattleCare AI. Built for academic demonstration.',
  footerDisclaimer:
    'Detections are AI estimates and support, not replace, veterinary advice.',

  severity: { high: 'High', medium: 'Medium', low: 'Low' },
  severitySuffix: 'severity',
  refresh: 'Refresh',
  justNow: 'just now',
  minAgo: (n) => `${n} min ago`,
  hrAgo: (n) => `${n} hr ago`,
  dAgo: (n) => `${n} d ago`,
  dash: '—',
  zoneNotRecorded: 'Zone not recorded',
  zoneUnknown: 'zone unknown',
  unknownAnimal: 'Unknown animal',
  notRecorded: 'Not recorded',
  match: 'match',
  acknowledged: 'acknowledged',
  awaitingOwner: 'awaiting owner',
  buzzerSounded: 'buzzer sounded',
  plastic: 'Plastic',
  fodder: 'Fodder',
  normalFeed: 'Normal feed',
  safe: 'Safe',
  alertLabel: 'Alert',
  logged: 'Plastic logged',

  home: {
    heroEyebrow: 'College project · neck-band monitoring',
    heroTitle: 'A band on the neck that catches plastic before the cow swallows it.',
    heroBody:
      "CattleCare AI pairs a sensor band with this website. The band reads the animal's chewing pattern, flags plastic, sounds its buzzer to interrupt the animal, and sends the alert straight to the owner's dashboard.",
    heroCtaPrimary: 'Open live monitor',
    heroCtaSecondary: 'See the dashboard',
    heroChips: ['Neck-band sensor', 'On-band buzzer', 'Live owner alerts'],
    previewBand: 'Band CC-1042',
    previewCowName: 'Kamadhenu',
    previewZone: 'Market Road, Ward 4',
    previewStatus: 'Plastic',
    previewStats: [
      { label: 'Chew pressure', value: '208 kPa' },
      { label: 'Saliva moisture', value: '21%' },
      { label: 'Band battery', value: '86%' },
    ],
    previewBuzzerTitle: 'Buzzer sounding',
    previewBuzzerBody: 'The band interrupts the animal so it drops the plastic.',
    previewAlertTitle: 'Alert delivered to the owner',
    previewAlertMessage:
      '"Plastic detected on Kamadhenu at Market Road. Buzzer is sounding."',
    previewBatteryNote: 'Band charges overnight, runs all day',

    problemEyebrow: 'The problem',
    problemTitle:
      'Plastic is not food. For street cattle, it is often the only thing on the menu.',
    problemP1:
      'Free-roaming urban dairy cattle survive on what they find: vegetable scraps, discarded meals and roadside litter. Because plastic carry bags, wrappers and bottles are mixed through that waste, animals ingest them along with the food.',
    problemP2:
      'The result is slow and often invisible. Plastic collects in the rumen, blocks digestion and leads to ruminal impaction, reduced milk yield, weight loss and, in severe cases, death. CattleCare AI exists to make that exposure visible before it becomes a case.',
    stats: [
      {
        value: '400 Mt',
        label: 'Plastic produced globally every year',
        source: 'OECD Global Plastics Outlook',
      },
      {
        value: '9%',
        label: 'Of all plastic waste ever made has been recycled',
        source: 'OECD',
      },
      {
        value: '22 Mt',
        label: 'Plastic leaked into the environment in 2019 alone',
        source: 'OECD',
      },
      {
        value: '3.5 Mt',
        label: 'Plastic waste generated in India each year',
        source: 'CPCB estimate',
      },
    ],
    problemCards: [
      {
        title: 'Food waste arrives wrapped',
        body: 'Street vendors and households leave leftovers in carry bags, so a meal and its packaging land in the same pile.',
      },
      {
        title: 'Open dumps are grazing grounds',
        body: 'Free-roaming dairy cattle feed at garbage points where plastic film is mixed through the food waste.',
      },
      {
        title: 'Waste is rarely segregated',
        body: 'Without separation at source, plastic cannot be diverted before animals reach it.',
      },
    ],

    howEyebrow: 'How the band works',
    howTitle: 'Sense, classify, buzz, alert.',
    howSubtitle:
      'No camera and no manual inspection. The band does the detection on the animal and the website does the tracking for the owner.',
    howSteps: [
      {
        title: 'The band senses the neck',
        body: 'A pressure sensor against the throat and a moisture probe read every chewing cycle the animal makes, plus neck temperature.',
      },
      {
        title: 'The pattern is classified',
        body: 'Plastic is tougher and drier than fodder. The classifier on the band compares the reading and decides whether the animal is eating fodder or plastic.',
      },
      {
        title: 'The buzzer interrupts',
        body: 'The moment plastic is flagged, the buzzer on the band sounds. The animal is startled and stops chewing before it swallows.',
      },
      {
        title: 'The owner is alerted',
        body: 'The reading goes to this website. The owner sees the cow, the grazing area, the confidence and the exact time, and can silence the buzzer from the dashboard.',
      },
    ],

    signalsEyebrow: 'What the band reads',
    signalsTitle: 'Three signals tell plastic from fodder.',
    signalsSubtitle:
      'The band is not a camera. It measures how the animal chews and what is happening at the sensor, then compares that reading against a plastic-versus-fodder model.',
    signals: [
      {
        title: 'Chewing pressure',
        body: 'Plastic bags and wrappers resist the jaw far more than grass or fodder, so the band sees a harder, more irregular bite.',
      },
      {
        title: 'Saliva moisture',
        body: 'Fodder is chewed wet. Plastic stays dry, so a long dry stretch is the strongest signal that something is wrong.',
      },
      {
        title: 'Neck temperature',
        body: 'Swallowing trouble shows up as a rise in neck surface temperature. The band uses it to grade how urgent the reading is.',
      },
    ],
    tableHeaders: ['Signal', 'Normal fodder', 'Plastic waste', 'Band response'],
    tableRows: [
      ['Chewing pressure', 'Light and even', 'Hard and irregular', 'Buzzer sounds if high'],
      ['Moisture at the sensor', 'High (60–80%)', 'Low (15–25%)', 'Raises plastic score'],
      ['Chewing rhythm', 'Steady, ~1 per second', 'Stuttering, long pauses', 'Flags possible chewing jam'],
      ['Band response', 'Logged as normal feed', 'Buzzer sounds, owner alerted', 'Alert saved for reports'],
    ],
    signalsFootnote:
      'A plastic flag is a warning, not a diagnosis. It tells the owner where to look and when, which is what makes a vet visit possible before the animal shows symptoms.',

    notesEyebrow: 'Project notes',
    notesTitle: 'Built for a faculty demonstration.',
    notesSubtitle:
      'The project covers the full loop: a wearable band that senses and reacts, and a web platform that tracks the animal and keeps the owner informed.',
    notesTags: ['Sensor band', 'Buzzer', 'Edge classifier', 'CattleCare website', 'Owner alerts'],
    notesCards: [
      {
        title: 'The band',
        body: 'A collar worn at the neck carries a pressure sensor, a moisture probe, a small controller, a buzzer and a battery. It samples the chewing pattern continuously and classifies each reading on the device.',
      },
      {
        title: 'The website',
        body: 'Readings arrive on the CattleCare platform. The owner sees live status per cow, a full alert history, and a PDF record of every detection for the vet or the ward office.',
      },
      {
        title: 'Demo mode',
        body: 'For this academic demonstration the band is represented by the test-reading buttons on the live monitor, so the buzzer and the owner alert can be shown without the physical prototype.',
      },
      {
        title: 'Limits',
        body: 'The band flags a chewing pattern that matches plastic. It does not confirm that the animal swallowed plastic, and it is not a substitute for a veterinary examination.',
      },
    ],

    bottomTitle:
      'Fit the band, open the monitor, and let the owner see what the animal is chewing.',
    bottomBody:
      'The monitor shows every band live. The dashboard shows which grazing areas keep turning up plastic, so the clean-up effort goes where it actually helps.',
    bottomPrimary: 'Open live monitor',
    bottomSecondary: 'View the dashboard',
  },

  monitor: {
    eyebrow: 'Neck-band monitoring',
    title: 'Live band status',
    subtitle:
      'Every band reports its sensor reading to this page. When the classifier flags plastic, the buzzer fires on the animal and the owner gets an alert here within seconds.',
    pairBandBtn: 'Pair a band',
    pairTitle: 'Pair a neck band',
    pairDesc:
      'Enter the ID printed on the band and the animal it is fitted to. The owner starts receiving alerts as soon as the first reading arrives.',
    fieldBandId: 'Band ID',
    fieldCowName: 'Cow name',
    fieldEarTag: 'Ear tag',
    fieldOwner: 'Owner',
    fieldZone: 'Grazing area',
    pairSubmit: 'Pair band',
    pairErrorGeneric: 'The band could not be paired.',
    pairSuccess: (cow, id) => `${cow} is now wearing band ${id}.`,

    kpiPaired: 'Bands paired',
    kpiBuzzing: 'Buzzers sounding now',
    kpiOpen: 'Open owner alerts',
    bandsInField: 'Bands in the field',
    bandsInFieldSub: 'Cow, grazing area and the latest reading from each band.',
    analyticsLink: 'Analytics',
    noBandsTitle: 'No band is paired yet',
    noBandsBody:
      "Fit the band to the animal, then pair it here with the ID printed on the device. Once it starts sending readings, this page shows the animal's status live.",

    tagPrefix: 'Tag',
    batterySuffix: '% battery',
    lastReading: 'Last reading',
    noReadingYet: 'No reading received yet.',
    buzzerAlertBanner: 'Buzzer sounding on the band. The owner has been alerted.',
    testReadingLabel: 'Send a test reading',
    btnPlastic: 'Plastic',
    btnNormalFeed: 'Normal feed',
    btnSilence: 'Silence buzzer',

    ownerAlertsTitle: 'Owner alerts',
    ownerAlertsSub: 'Messages delivered to the owner on this site',
    openSuffix: 'open',
    noAlertsTitle: 'No alerts yet',
    noAlertsBody:
      "When a band flags plastic, the owner's alert appears here within seconds.",
    btnSeen: 'Seen',
    demoNote:
      'For the demonstration, the "Send a test reading" buttons stand in for the band\'s sensor so you can watch the buzzer and the owner alert happen live.',

    toastPlastic: (cow) => `${cow}: plastic detected`,
    toastFeed: (cow) => `${cow}: normal fodder, no plastic.`,
    toastSilenced: (cow) => `Buzzer silenced on ${cow}'s band.`,
  },

  dashboard: {
    eyebrow: 'Alert analytics',
    title: 'Detection dashboard',
    subtitle:
      'What the bands have caught over time: how often plastic was detected, how serious the readings were, and which grazing areas need attention first.',
    kpis: {
      bands: { label: 'Bands paired', note: 'Animals wearing a band' },
      total: { label: 'Plastic alerts', note: 'All detections on record' },
      open: { label: 'Open alerts', note: 'Not yet acknowledged' },
      today: { label: 'Alerts today', note: 'Since midnight' },
      buzzing: { label: 'Buzzers on now', note: 'Bands interrupting an animal' },
    },
    trendTitle: 'Detections over 14 days',
    trendSub: 'Plastic alerts raised by the bands',
    alertsSeriesName: 'Alerts',
    severityTitle: 'Severity split',
    severitySub: 'How urgent the readings were',
    noDetectionsYet: 'No detections recorded yet.',
    zonesTitle: 'Worst grazing areas',
    zonesSub: 'Where the bands flagged plastic most',
    noLocationData: 'No location data yet.',
    detectionsAcrossAll: (count) =>
      `${count} detection${count === 1 ? '' : 's'} across all bands.`,
    latestAlertsTitle: 'Latest alerts',
    latestAlertsSub: (shown, total) =>
      `The newest ${shown} of ${total} recorded detections.`,
    allReportsLink: 'All reports',
    emptyTitle: 'No detections recorded yet',
    emptyBody:
      'Pair a band on the live monitor and send a test reading to see alerts appear here.',
    tableHeaders: {
      cow: 'Cow',
      band: 'Band',
      zone: 'Grazing area',
      severity: 'Severity',
      confidence: 'Confidence',
      when: 'When',
      ownerAlert: 'Owner alert',
    },
    statusAcknowledged: 'Acknowledged',
    statusWaiting: 'Waiting',
  },

  protection: {
    eyebrow: 'Cattle protection',
    title: 'Plastic does not pass through a cow. It stays.',
    body: "A cow's stomach is built for grass, not film. Once plastic is swallowed it cannot be broken down, and it slowly turns a healthy animal into an impaction case. This page explains what happens, how to spot it, and what to change on the street.",
    chips: ['Ruminal impaction', 'Reduced milk yield', 'Preventable'],
    vetAlt: 'A veterinarian examining a dairy cow with a stethoscope',

    insideEyebrow: 'What happens inside',
    insideTitle: 'From one swallowed bag to a blocked rumen.',
    steps: [
      {
        title: 'Ingestion',
        body: 'Plastic film is swallowed with food waste. Cattle cannot separate a carry bag from a vegetable peel once it is coated in food.',
      },
      {
        title: 'Accumulation',
        body: 'Plastic is not digested. It stays in the rumen and collects over weeks, binding with fibre into a dense mass.',
      },
      {
        title: 'Ruminal impaction',
        body: 'The mass blocks normal flow. Rumen movement slows, digestion stalls and the animal stops ruminating properly.',
      },
      {
        title: 'Systemic decline',
        body: 'Appetite drops, milk yield falls, bloat recurs and the animal loses condition. Without intervention it can be fatal.',
      },
    ],

    signsEyebrow: 'Warning signs',
    signsTitle: 'What a herder or volunteer should watch for',
    signsBody:
      'Impaction develops slowly, so the earliest signals are behavioural. Any animal showing these signs near a known dumping ground should be examined by a veterinarian.',
    signs: [
      'Sudden drop in appetite or refusal of feed',
      'Repeated bloating or tympany',
      'Very little or no rumination (chewing cud)',
      'Dry, hard or reduced dung',
      'Falling milk yield in a lactating cow',
      'Progressive weight loss and dullness',
    ],

    preventionEyebrow: 'Prevention',
    preventionTitle: 'Four habits that keep plastic out of the rumen',
    preventionCards: [
      {
        title: 'Never feed in plastic',
        body: 'Food waste should never be handed over in thin carry bags. Serve it in a steel or reusable container, and take the bag back.',
      },
      {
        title: 'Covered, separated bins',
        body: 'Wet waste and dry plastic belong in different bins with lids, so cattle cannot tip a bin and graze through mixed rubbish.',
      },
      {
        title: 'Clear hotspots early',
        body: 'A plastic pile removed the same day is a pile no animal eats from. Use this app to log hotspots and track repeat offenders.',
      },
      {
        title: 'Act on symptoms fast',
        body: 'If an animal shows impaction signs, call a veterinarian immediately. Early rumen evacuation saves lives; delay rarely does.',
      },
    ],

    wasteEyebrow: 'Waste management',
    wasteTitle: 'Recommendations for the street, not just the animal.',
    wasteBody:
      'Plastic reaches cattle because of how waste is handled before it is collected. These are the practical changes a ward, panchayat or campus can make.',
    wasteTip: 'Pair any clean-up with segregation, or the same pile returns within days.',
    recommendations: [
      'Segregate at source: separate wet food waste from dry plastic in every household, shop and eatery.',
      'Place covered community bins at market edges and crossroads, where waste is currently dumped in the open.',
      'Fix a collection schedule so bins are emptied before they overflow into the street.',
      'Keep designated feeding points for cattle away from bins, drains and dumping grounds.',
      'Run monthly clean-up drives at recorded high-risk spots and log the result in the dashboard.',
    ],

    honestNoteTitle: 'An honest note',
    honestNoteBody:
      'This page summarises widely reported veterinary findings for an academic project. It is not a diagnosis. Suspected impaction must be assessed by a qualified veterinarian; imaging and rumen examination cannot be replaced by a photograph.',
    ctaAwareness: 'Community awareness',
    preventionMotto: 'Prevention beats treatment every time',
  },

  awareness: {
    eyebrow: 'Awareness',
    title: 'A plastic-free street is a cattle-safe street.',
    subtitle:
      'Awareness is the cheapest intervention available. These posters, campaign ideas and citizen tips are written to be used at markets, schools, dairy sheds and resident meetings.',
    postersTitle: 'Campaign posters',
    postersSub:
      'Print at A3 and place them where waste is actually dumped: tea stalls, vegetable markets, bus stops and dairy sheds.',
    postersBadge: 'Plastic-free streets campaign',
    posters: [
      {
        kicker: 'Campaign poster 01',
        title: 'Plastic-free streets',
        body: 'A clean kerb is a safe grazing ground. Sweep, bag and bin plastic before dusk.',
        alt: 'Plastic-free streets awareness poster',
      },
      {
        kicker: 'Campaign poster 02',
        title: 'Segregate at source',
        body: 'Wet waste in one bin, plastic in another. Two bins are all it takes.',
        alt: 'Segregate at source awareness poster',
      },
    ],
    pillars: [
      {
        title: 'Say it where it happens',
        body: 'Posters at tea stalls, markets and dairy sheds reach the people handling food waste every day.',
      },
      {
        title: 'Make it collective',
        body: 'One household separating waste changes little. A street doing it together changes the pile.',
      },
      {
        title: 'Protect the animal first',
        body: 'Cattle cannot choose what they eat. The choice belongs to the people who leave the waste out.',
      },
    ],
    tipsEyebrow: 'Tips for citizens',
    tipsTitle: 'Six things anyone can start this week.',
    tips: [
      {
        title: 'Carry a cloth bag',
        body: 'One reusable bag per person removes hundreds of thin carry bags from the street each year.',
      },
      {
        title: 'Never serve food in plastic',
        body: 'Hand over leftovers in a container, not a carry bag. Take the bag home with you.',
      },
      {
        title: 'Two bins, always',
        body: 'Keep wet waste and dry plastic separate at home, so neither reaches a street pile mixed.',
      },
      {
        title: "Report, don't walk past",
        body: 'Photograph an overflowing bin or a plastic hotspot and log it in CattleCare AI.',
      },
      {
        title: 'Clean one spot weekly',
        body: 'Adopt a stretch of street. Ten minutes a week keeps a hotspot from reforming.',
      },
      {
        title: 'Talk to the vendors',
        body: 'Shopkeepers near cattle routes are the fastest allies in cutting single-use bags.',
      },
    ],
    bottomTitle: 'Start a clean-up with a record behind it.',
    bottomBody:
      'Clear the spot, then check which bands flagged plastic there. A documented alert is far harder for a ward office to ignore than a complaint.',
    bottomPrimary: 'Open live monitor',
    bottomSecondary: 'Cattle protection guide',
  },

  reports: {
    eyebrow: 'Detection reports',
    title: 'Alert records',
    subtitle:
      'Every plastic detection the bands have raised, with the sensor reading behind it. Open a record to see the full detail, or download it as a PDF for the vet or the ward office.',
    savedTitle: 'Saved reports',
    savedCount: (n) => `${n} detection${n === 1 ? '' : 's'} on record`,
    emptyTitle: 'No reports to show yet',
    emptyBody:
      'A report is created automatically every time a band flags plastic. Send a test reading from the live monitor to see one appear.',
    emptyCta: 'Go to live monitor',
    bandPrefix: 'Band',
    btnPdf: 'PDF',
    labelDetected: 'Detected',
    labelConfidence: 'Confidence',
    labelBuzzer: 'Buzzer',
    buzzerYes: 'Sounded',
    buzzerNo: 'Not sounded',
    labelOwner: 'Owner',
    sensorHeading: 'Sensor reading',
    chewPressure: 'Chew pressure',
    salivaMoisture: 'Saliva moisture',
    neckTemp: 'Neck temperature',
    ownerAlertHeading: 'Alert sent to the owner',
    acknowledgedAt: (date) => `Acknowledged ${date}`,
    waitingOwner: 'Waiting for the owner to acknowledge.',
    nextStepsHeading: 'Recommended next steps',
    nextSteps: {
      high: [
        'Move the animal away from the waste spot now and check its mouth for plastic.',
        'Clear the plastic from the grazing area before the herd returns.',
        'Watch for drooling, bloating or reduced appetite over the next 48 hours.',
        'Call the vet if the animal stops chewing or appears dull.',
      ],
      medium: [
        'Check the spot the band flagged and remove loose plastic.',
        'Keep the animal off that stretch of street for the rest of the day.',
        'Note the location so the collection crew can be told.',
      ],
      low: [
        "Keep an eye on the animal's grazing pattern for the rest of the day.",
        'Clear any plastic you find along the same route.',
      ],
    },
    footnote:
      'The band flags a chewing pattern; it does not confirm that the animal swallowed plastic. Use this record alongside a veterinary examination.',
    toastDownloaded: 'Report downloaded.',
    toastDownloadError: 'The report could not be generated.',
  },

  alertMessage: (deviceId, cowName, zone) =>
    `Plastic detected by band ${deviceId} on ${cowName} at ${zone}. The band buzzer is sounding.`,
  readingPaired: 'Band paired. Waiting for the first sensor reading.',
  readingNormal: (conf) => `Normal fodder chewing pattern (${conf}% confidence).`,
  readingPlastic: (conf) => `Plastic-like chewing pattern detected (${conf}% confidence).`,
  readingSilenced: 'Buzzer silenced by the owner.',
};

const kn: Translations = {
  brand: 'ಕ್ಯಾಟಲ್‌ಕೇರ್ AI',
  brandSub: 'ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ ಮೇಲ್ವಿಚಾರಣೆ',
  nav: {
    home: 'ಮುಖಪುಟ',
    monitor: 'ಲೈವ್ ಮಾನಿಟರ್',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    protection: 'ಗೋ ಸಂರಕ್ಷಣೆ',
    awareness: 'ಜಾಗೃತಿ',
    reports: 'ವರದಿಗಳು',
  },
  ctaLiveMonitor: 'ಲೈವ್ ಮಾನಿಟರ್',
  openMenu: 'ಮೆನು ತೆರೆಯಿರಿ',
  closeMenu: 'ಮೆನು ಮುಚ್ಚಿರಿ',

  footerDesc:
    'ಕುತ್ತಿಗೆ ಪಟ್ಟಿಯ ಮೇಲ್ವಿಚಾರಣಾ ವೇದಿಕೆ: ಈ ಪಟ್ಟಿ ಪ್ರಾಣಿಯ ಜಗಿಯುವಿಕೆಯನ್ನು ಓದುತ್ತದೆ, ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಯಾದ ತಕ್ಷಣ ಬಜರ್ ಬಾರಿಸುತ್ತದೆ ಮತ್ತು ಮಾಲೀಕರಿಗೆ ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ತಿಳಿಸುತ್ತದೆ.',
  footerProjectTag:
    'ಕಾಲೇಜು ಯೋಜನೆ · ಬೀದಿಗಳಲ್ಲಿ ಅಲೆಯುವ ನಗರ ಹಾಲುಗೊಡುವ ಜಾನುವಾರುಗಳಿಂದ ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ ಸೇವನೆ',
  footerPlatform: 'ವೇದಿಕೆ',
  footerTakeAction: 'ಕ್ರಮ ಕೈಗೊಳ್ಳಿ',
  footerActionDesc:
    'ನಿಮ್ಮ ಬೀದಿಯಲ್ಲಿನ ಪ್ಲಾಸ್ಟಿಕ್ ಹಾಟ್‌ಸ್ಪಾಟ್ ಬಗ್ಗೆ ವರದಿ ಮಾಡಿ, ಜಾನುವಾರುಗಳನ್ನು ತೆರೆದ ತ್ಯಾಜ್ಯದಿಂದ ದೂರವಿಡಿ ಮತ್ತು ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆಗೆ ಒತ್ತಾಯಿಸಿ.',
  footerCampaignLink: 'ಸ್ವಚ್ಛ ಬೀದಿ ಅಭಿಯಾನಕ್ಕೆ ಸೇರಿ',
  footerCopyright: 'ಕ್ಯಾಟಲ್‌ಕೇರ್ AI. ಶೈಕ್ಷಣಿಕ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
  footerDisclaimer:
    'ಪತ್ತೆಹಚ್ಚುವಿಕೆಗಳು AI ಅಂದಾಜುಗಳಾಗಿವೆ; ಇವು ಪಶುವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ಸಹಾಯಕವೇ ಹೊರತು ಪರ್ಯಾಯವಲ್ಲ.',

  severity: { high: 'ಹೆಚ್ಚು', medium: 'ಮಧ್ಯಮ', low: 'ಕಡಿಮೆ' },
  severitySuffix: 'ತೀವ್ರತೆ',
  refresh: 'ರಿಫ್ರೆಶ್',
  justNow: 'ಈಗಷ್ಟೇ',
  minAgo: (n) => `${n} ನಿಮಿಷದ ಹಿಂದೆ`,
  hrAgo: (n) => `${n} ಗಂಟೆಯ ಹಿಂದೆ`,
  dAgo: (n) => `${n} ದಿನದ ಹಿಂದೆ`,
  dash: '—',
  zoneNotRecorded: 'ಪ್ರದೇಶ ದಾಖಲಾಗಿಲ್ಲ',
  zoneUnknown: 'ಅಜ್ಞಾತ ಪ್ರದೇಶ',
  unknownAnimal: 'ಅಜ್ಞಾತ ಪ್ರಾಣಿ',
  notRecorded: 'ದಾಖಲಾಗಿಲ್ಲ',
  match: 'ಹೊಂದಾಣಿಕೆ',
  acknowledged: 'ದೃಢೀಕರಿಸಲಾಗಿದೆ',
  awaitingOwner: 'ಮಾಲೀಕರ ಪ್ರತಿಕ್ರಿಯೆ ಬಾಕಿ',
  buzzerSounded: 'ಬಜರ್ ಸದ್ದು ಮಾಡಿತು',
  plastic: 'ಪ್ಲಾಸ್ಟಿಕ್',
  fodder: 'ಮೇವು',
  normalFeed: 'ಸಾಮಾನ್ಯ ಮೇವು',
  safe: 'ಸುರಕ್ಷಿತ',
  alertLabel: 'ಎಚ್ಚರಿಕೆ',
  logged: 'ಪ್ಲಾಸ್ಟಿಕ್ ದಾಖಲಾಗಿದೆ',

  home: {
    heroEyebrow: 'ಕಾಲೇಜು ಯೋಜನೆ · ಕುತ್ತಿಗೆ ಪಟ್ಟಿ ಮೇಲ್ವಿಚಾರಣೆ',
    heroTitle: 'ಹಸು ಪ್ಲಾಸ್ಟಿಕ್ ನುಂಗುವ ಮೊದಲೇ ಪತ್ತೆಹಚ್ಚುವ ಕುತ್ತಿಗೆ ಪಟ್ಟಿ.',
    heroBody:
      'ಕ್ಯಾಟಲ್‌ಕೇರ್ AI ಸೆನ್ಸಾರ್ ಪಟ್ಟಿಯನ್ನು ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಜೋಡಿಸುತ್ತದೆ. ಈ ಪಟ್ಟಿ ಪ್ರಾಣಿಯ ಜಗಿಯುವ ವಿಧಾನವನ್ನು ಓದುತ್ತದೆ, ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಹಚ್ಚುತ್ತದೆ, ಪ್ರಾಣಿಯನ್ನು ತಡೆಯಲು ಬಜರ್ ಬಾರಿಸುತ್ತದೆ ಮತ್ತು ಮಾಲೀಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ನೇರವಾಗಿ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸುತ್ತದೆ.',
    heroCtaPrimary: 'ಲೈವ್ ಮಾನಿಟರ್ ತೆರೆಯಿರಿ',
    heroCtaSecondary: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ',
    heroChips: ['ಕುತ್ತಿಗೆ ಪಟ್ಟಿ ಸೆನ್ಸಾರ್', 'ಪಟ್ಟಿಯಲ್ಲಿನ ಬಜರ್', 'ಲೈವ್ ಮಾಲೀಕರ ಎಚ್ಚರಿಕೆಗಳು'],
    previewBand: 'ಪಟ್ಟಿ CC-1042',
    previewCowName: 'ಕಾಮಧೇನು',
    previewZone: 'ಮಾರ್ಕೆಟ್ ರಸ್ತೆ, ವಾರ್ಡ್ 4',
    previewStatus: 'ಪ್ಲಾಸ್ಟಿಕ್',
    previewStats: [
      { label: 'ಜಗಿಯುವ ಒತ್ತಡ', value: '208 kPa' },
      { label: 'ಲಾಲಾರಸದ ತೇವಾಂಶ', value: '21%' },
      { label: 'ಪಟ್ಟಿಯ ಬ್ಯಾಟರಿ', value: '86%' },
    ],
    previewBuzzerTitle: 'ಬಜರ್ ಸದ್ದು ಮಾಡುತ್ತಿದೆ',
    previewBuzzerBody: 'ಪ್ರಾಣಿ ಪ್ಲಾಸ್ಟಿಕ್ ಬಿಡುವಂತೆ ಪಟ್ಟಿ ಎಚ್ಚರಿಸುತ್ತದೆ.',
    previewAlertTitle: 'ಮಾಲೀಕರಿಗೆ ಎಚ್ಚರಿಕೆ ತಲುಪಿದೆ',
    previewAlertMessage:
      '"ಮಾರ್ಕೆಟ್ ರಸ್ತೆಯಲ್ಲಿ ಕಾಮಧೇನುವಿಗೆ ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಯಾಗಿದೆ. ಬಜರ್ ಸದ್ದು ಮಾಡುತ್ತಿದೆ."',
    previewBatteryNote: 'ರಾತ್ರಿ ಚಾರ್ಜ್ ಮಾಡಿದರೆ ಇಡೀ ದಿನ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',

    problemEyebrow: 'ಸಮಸ್ಯೆ',
    problemTitle:
      'ಪ್ಲಾಸ್ಟಿಕ್ ಆಹಾರವಲ್ಲ. ಬೀದಿ ಜಾನುವಾರುಗಳಿಗೆ ಅನೇಕ ಬಾರಿ ಅದೇ ಸಿಗುವ ವಸ್ತುವಾಗಿದೆ.',
    problemP1:
      'ನಗರಗಳಲ್ಲಿ ಅಲೆಯುವ ಹಾಲುಗೊಡುವ ಜಾನುವಾರುಗಳು ತರಕಾರಿ ತ್ಯಾಜ್ಯ, ಉಳಿದ ಆಹಾರ ಮತ್ತು ರಸ್ತೆ ಬದಿಯ ಕಸವನ್ನು ತಿಂದು ಬದುಕುತ್ತವೆ. ಪ್ಲಾಸ್ಟಿಕ್ ಕ್ಯಾರಿ ಬ್ಯಾಗ್‌ಗಳು, ರಾಪರ್‌ಗಳು ಮತ್ತು ಬಾಟಲಿಗಳು ಆ ಕಸದೊಂದಿಗೆ ಬೆರೆತಿರುವುದರಿಂದ ಪ್ರಾಣಿಗಳು ಆಹಾರದೊಂದಿಗೆ ಅವುಗಳನ್ನು ನುಂಗುತ್ತವೆ.',
    problemP2:
      'ಇದರ ಪರಿಣಾಮ ನಿಧಾನವಾಗಿ ಮತ್ತು ಹೆಚ್ಚಾಗಿ ಕಾಣಿಸದಂತೆ ನಡೆಯುತ್ತದೆ. ಪ್ಲಾಸ್ಟಿಕ್ ಹೊಟ್ಟೆಯಲ್ಲಿ (ರೂಮೆನ್‌ನಲ್ಲಿ) ಸಂಗ್ರಹವಾಗಿ ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಅಡ್ಡಿಪಡಿಸುತ್ತದೆ, ಹಾಲಿನ ಇಳುವರಿ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ, ತೂಕ ನಷ್ಟ ಮತ್ತು ತೀವ್ರ ಪ್ರಕರಣಗಳಲ್ಲಿ ಸಾವಿಗೆ ಕಾರಣವಾಗುತ್ತದೆ. ಅನಾಹುತವಾಗುವ ಮೊದಲೇ ಈ ಅಪಾಯವನ್ನು ತೋರಿಸಲು ಕ್ಯಾಟಲ್‌ಕೇರ್ AI ಇದೆ.',
    stats: [
      {
        value: '400 Mt',
        label: 'ಪ್ರತಿ ವರ್ಷ ಜಾಗತಿಕವಾಗಿ ಉತ್ಪಾದನೆಯಾಗುವ ಪ್ಲಾಸ್ಟಿಕ್',
        source: 'OECD ಗ್ಲೋಬಲ್ ಪ್ಲಾಸ್ಟಿಕ್ಸ್ ಔಟ್‌ಲುಕ್',
      },
      {
        value: '9%',
        label: 'ಇಲ್ಲಿಯವರೆಗೆ ಮರುಬಳಕೆಯಾದ ಒಟ್ಟು ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ',
        source: 'OECD',
      },
      {
        value: '22 Mt',
        label: '2019 ರಲ್ಲೇ ಪರಿಸರಕ್ಕೆ ಸೋರಿಕೆಯಾದ ಪ್ಲಾಸ್ಟಿಕ್',
        source: 'OECD',
      },
      {
        value: '3.5 Mt',
        label: 'ಭಾರತದಲ್ಲಿ ಪ್ರತಿ ವರ್ಷ ಉತ್ಪಾದನೆಯಾಗುವ ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ',
        source: 'CPCB ಅಂದಾಜು',
      },
    ],
    problemCards: [
      {
        title: 'ಆಹಾರ ತ್ಯಾಜ್ಯ ಪ್ಲಾಸ್ಟಿಕ್‌ನಲ್ಲಿ ಬರುತ್ತದೆ',
        body: 'ಬೀದಿ ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ಮನೆಗಳು ಉಳಿದ ಆಹಾರವನ್ನು ಕ್ಯಾರಿ ಬ್ಯಾಗ್‌ಗಳಲ್ಲಿ ಎಸೆಯುವುದರಿಂದ ಆಹಾರ ಮತ್ತು ಪ್ಲಾಸ್ಟಿಕ್ ಒಂದೇ ರಾಶಿಯಲ್ಲಿ ಸೇರುತ್ತವೆ.',
      },
      {
        title: 'ತೆರೆದ ಕಸದ ರಾಶಿಗಳೇ ಮೇಯುವ ಸ್ಥಳಗಳು',
        body: 'ಅಲೆಯುವ ಜಾನುವಾರುಗಳು ಪ್ಲಾಸ್ಟಿಕ್ ಬೆರೆತ ಆಹಾರ ತ್ಯಾಜ್ಯವಿರುವ ಕಸದ ತೊಟ್ಟಿಗಳ ಬಳಿ ಮೇಯುತ್ತವೆ.',
      },
      {
        title: 'ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆ ಅಪರೂಪ',
        body: 'ಮೂಲದಲ್ಲಿಯೇ ವಿಂಗಡಣೆ ಇಲ್ಲದಿದ್ದರೆ ಪ್ರಾಣಿಗಳ ಕೈಗೆ ಸೇರುವ ಮುನ್ನ ಪ್ಲಾಸ್ಟಿಕ್‌ ಅನ್ನು ಬೇರ್ಪಡಿಸಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ.',
      },
    ],

    howEyebrow: 'ಪಟ್ಟಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    howTitle: 'ಗ್ರಹಿಸಿ, ವರ್ಗೀಕರಿಸಿ, ಬಜರ್ ಬಾರಿಸಿ, ಎಚ್ಚರಿಸಿ.',
    howSubtitle:
      'ಕ್ಯಾಮೆರಾ ಇಲ್ಲ, ಕೈಯಿಂದ ಪರಿಶೀಲಿಸುವ ಅಗತ್ಯವಿಲ್ಲ. ಪ್ರಾಣಿಯ ಮೇಲಿರುವ ಪಟ್ಟಿಯೇ ಪತ್ತೆಹಚ್ಚುತ್ತದೆ ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಮಾಲೀಕರಿಗಾಗಿ ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತದೆ.',
    howSteps: [
      {
        title: 'ಪಟ್ಟಿ ಕುತ್ತಿಗೆಯನ್ನು ಗ್ರಹಿಸುತ್ತದೆ',
        body: 'ಗಂಟಲಿನ ಮೇಲಿನ ಒತ್ತಡ ಸೆನ್ಸಾರ್ ಮತ್ತು ತೇವಾಂಶ ಪ್ರೋಬ್ ಪ್ರಾಣಿಯ ಪ್ರತಿ ಜಗಿಯುವ ಚಕ್ರ ಮತ್ತು ಕುತ್ತಿಗೆಯ ತಾಪಮಾನವನ್ನು ಓದುತ್ತವೆ.',
      },
      {
        title: 'ವಿಧಾನವನ್ನು ವರ್ಗೀಕರಿಸಲಾಗುತ್ತದೆ',
        body: 'ಪ್ಲಾಸ್ಟಿಕ್ ಮೇವಿಗಿಂತ ಗಟ್ಟಿ ಮತ್ತು ಒಣಗಿರುತ್ತದೆ. ಪಟ್ಟಿಯಲ್ಲಿರುವ ಕ್ಲಾಸಿಫೈಯರ್ ಪ್ರಾಣಿ ಮೇವು ತಿನ್ನುತ್ತಿದೆಯೇ ಅಥವಾ ಪ್ಲಾಸ್ಟಿಕ್ ತಿನ್ನುತ್ತಿದೆಯೇ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      },
      {
        title: 'ಬಜರ್ ತಡೆಯುತ್ತದೆ',
        body: 'ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಯಾದ ತಕ್ಷಣ ಪಟ್ಟಿಯಲ್ಲಿನ ಬಜರ್ ಸದ್ದು ಮಾಡುತ್ತದೆ. ಪ್ರಾಣಿ ಚಕಿತಗೊಂಡು ನುಂಗುವ ಮೊದಲೇ ಜಗಿಯುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ.',
      },
      {
        title: 'ಮಾಲೀಕರಿಗೆ ಎಚ್ಚರಿಕೆ',
        body: 'ಓದಿದ ಮಾಹಿತಿ ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಬರುತ್ತದೆ. ಮಾಲೀಕರು ಹಸು, ಮೇಯುವ ಪ್ರದೇಶ, ನಿಖರತೆ ಮತ್ತು ಸಮಯವನ್ನು ನೋಡಬಹುದು ಹಾಗೂ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಬಜರ್ ನಿಲ್ಲಿಸಬಹುದು.',
      },
    ],

    signalsEyebrow: 'ಪಟ್ಟಿ ಏನು ಓದುತ್ತದೆ',
    signalsTitle: 'ಮೂರು ಸಂಕೇತಗಳು ಪ್ಲಾಸ್ಟಿಕ್‌ ಅನ್ನು ಮೇವಿನಿಂದ ಬೇರ್ಪಡಿಸುತ್ತವೆ.',
    signalsSubtitle:
      'ಈ ಪಟ್ಟಿ ಕ್ಯಾಮೆರಾ ಅಲ್ಲ. ಪ್ರಾಣಿ ಹೇಗೆ ಜಗಿಯುತ್ತದೆ ಮತ್ತು ಸೆನ್ಸಾರ್ ಬಳಿ ಏನಾಗುತ್ತಿದೆ ಎಂಬುದನ್ನು ಅಳೆದು ಪ್ಲಾಸ್ಟಿಕ್ ಮತ್ತು ಮೇವಿನ ಮಾದರಿಗೆ ಹೋಲಿಸುತ್ತದೆ.',
    signals: [
      {
        title: 'ಜಗಿಯುವ ಒತ್ತಡ',
        body: 'ಪ್ಲಾಸ್ಟಿಕ್ ಬ್ಯಾಗ್ ಮತ್ತು ರಾಪರ್‌ಗಳು ಹುಲ್ಲು ಅಥವಾ ಮೇವಿಗಿಂತ ದವಡೆಗೆ ಹೆಚ್ಚು ಪ್ರತಿರೋಧ ಒಡ್ಡುತ್ತವೆ; ಹಾಗಾಗಿ ಪಟ್ಟಿಗೆ ಗಟ್ಟಿ ಮತ್ತು ಅಸಮ ಕಡಿತ ಕಂಡುಬರುತ್ತದೆ.',
      },
      {
        title: 'ಲಾಲಾರಸದ ತೇವಾಂಶ',
        body: 'ಮೇವನ್ನು ತೇವವಾಗಿ ಜಗಿಯಲಾಗುತ್ತದೆ. ಪ್ಲಾಸ್ಟಿಕ್ ಒಣಗಿಯೇ ಇರುತ್ತದೆ; ಹಾಗಾಗಿ ದೀರ್ಘಕಾಲ ಒಣಗಿದ ಓದು ಅತಿ ಪ್ರಬಲ ಎಚ್ಚರಿಕೆಯ ಸಂಕೇತ.',
      },
      {
        title: 'ಕುತ್ತಿಗೆಯ ತಾಪಮಾನ',
        body: 'ನುಂಗುವ ತೊಂದರೆ ಕುತ್ತಿಗೆಯ ಮೇಲ್ಮೈ ತಾಪಮಾನದ ಏರಿಕೆಯಾಗಿ ಕಾಣಿಸುತ್ತದೆ. ಎಚ್ಚರಿಕೆಯ ತೀವ್ರತೆಯನ್ನು ನಿರ್ಧರಿಸಲು ಪಟ್ಟಿ ಇದನ್ನು ಬಳಸುತ್ತದೆ.',
      },
    ],
    tableHeaders: ['ಸಂಕೇತ', 'ಸಾಮಾನ್ಯ ಮೇವು', 'ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ', 'ಪಟ್ಟಿಯ ಪ್ರತಿಕ್ರಿಯೆ'],
    tableRows: [
      ['ಜಗಿಯುವ ಒತ್ತಡ', 'ಹಗುರ ಮತ್ತು ಸಮನಾದ', 'ಗಟ್ಟಿ ಮತ್ತು ಅಸಮ', 'ಹೆಚ್ಚಿದ್ದರೆ ಬಜರ್ ಸದ್ದು'],
      ['ಸೆನ್ಸಾರ್ ಬಳಿ ತೇವಾಂಶ', 'ಹೆಚ್ಚು (60–80%)', 'ಕಡಿಮೆ (15–25%)', 'ಪ್ಲಾಸ್ಟಿಕ್ ಅಂಕ ಏರಿಕೆ'],
      ['ಜಗಿಯುವ ಲಯ', 'ಸ್ಥಿರ, ಸೆಕೆಂಡಿಗೆ ~1', 'ಅಡಚಣೆ, ದೀರ್ಘ ವಿರಾಮ', 'ಜಗಿಯುವ ತೊಂದರೆ ಗುರುತು'],
      ['ಪಟ್ಟಿಯ ಪ್ರತಿಕ್ರಿಯೆ', 'ಸಾಮಾನ್ಯ ಮೇವಾಗಿ ದಾಖಲು', 'ಬಜರ್ ಸದ್ದು, ಮಾಲೀಕರಿಗೆ ಎಚ್ಚರಿಕೆ', 'ವರದಿಗಾಗಿ ಎಚ್ಚರಿಕೆ ಉಳಿಕೆ'],
    ],
    signalsFootnote:
      'ಪ್ಲಾಸ್ಟಿಕ್ ಎಚ್ಚರಿಕೆಯು ಒಂದು ಮುನ್ನೆಚ್ಚರಿಕೆಯೇ ಹೊರತು ರೋಗನಿರ್ಣಯವಲ್ಲ. ರೋಗಲಕ್ಷಣಗಳು ಕಾಣಿಸುವ ಮೊದಲೇ ಪಶುವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಲು ಇದು ಮಾಲೀಕರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',

    notesEyebrow: 'ಯೋಜನೆಯ ಟಿಪ್ಪಣಿಗಳು',
    notesTitle: 'ಅಧ್ಯಾಪಕರ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
    notesSubtitle:
      'ಈ ಯೋಜನೆ ಸಂಪೂರ್ಣ ಚಕ್ರವನ್ನು ಒಳಗೊಂಡಿದೆ: ಗ್ರಹಿಸಿ ಪ್ರತಿಕ್ರಿಯಿಸುವ ಧರಿಸಬಹುದಾದ ಪಟ್ಟಿ ಮತ್ತು ಪ್ರಾಣಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮಾಲೀಕರಿಗೆ ತಿಳಿಸುವ ವೆಬ್ ವೇದಿಕೆ.',
    notesTags: ['ಸೆನ್ಸಾರ್ ಪಟ್ಟಿ', 'ಬಜರ್', 'ಎಡ್ಜ್ ಕ್ಲಾಸಿಫೈಯರ್', 'ಕ್ಯಾಟಲ್‌ಕೇರ್ ವೆಬ್‌ಸೈಟ್', 'ಮಾಲೀಕರ ಎಚ್ಚರಿಕೆಗಳು'],
    notesCards: [
      {
        title: 'ಪಟ್ಟಿ (ಬ್ಯಾಂಡ್)',
        body: 'ಕುತ್ತಿಗೆಗೆ ಧರಿಸುವ ಕಾಲರ್‌ನಲ್ಲಿ ಒತ್ತಡ ಸೆನ್ಸಾರ್, ತೇವಾಂಶ ಪ್ರೋಬ್, ಸಣ್ಣ ಕಂಟ್ರೋಲರ್, ಬಜರ್ ಮತ್ತು ಬ್ಯಾಟರಿ ಇರುತ್ತದೆ. ಇದು ನಿರಂತರವಾಗಿ ಜಗಿಯುವ ವಿಧಾನವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
      },
      {
        title: 'ವೆಬ್‌ಸೈಟ್',
        body: 'ಮಾಹಿತಿ ಕ್ಯಾಟಲ್‌ಕೇರ್ ವೇದಿಕೆಗೆ ಬರುತ್ತದೆ. ಮಾಲೀಕರು ಪ್ರತಿ ಹಸುವಿನ ಲೈವ್ ಸ್ಥಿತಿ, ಸಂಪೂರ್ಣ ಎಚ್ಚರಿಕೆ ಇತಿಹಾಸ ಮತ್ತು ವೆಟ್ ಅಥವಾ ವಾರ್ಡ್ ಕಚೇರಿಗೆ PDF ವರದಿಯನ್ನು ನೋಡಬಹುದು.',
      },
      {
        title: 'ಡೆಮೊ ಮೋಡ್',
        body: 'ಈ ಶೈಕ್ಷಣಿಕ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಭೌತಿಕ ಮೂಲಮಾದರಿ ಇಲ್ಲದೆಯೇ ಬಜರ್ ಮತ್ತು ಮಾಲೀಕರ ಎಚ್ಚರಿಕೆಯನ್ನು ತೋರಿಸಲು ಲೈವ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಪರೀಕ್ಷಾ ಬಟನ್‌ಗಳನ್ನು ನೀಡಲಾಗಿದೆ.',
      },
      {
        title: 'ಮಿತಿಗಳು',
        body: 'ಪಟ್ಟಿ ಪ್ಲಾಸ್ಟಿಕ್‌ಗೆ ಹೋಲುವ ಜಗಿಯುವ ವಿಧಾನವನ್ನು ಮಾತ್ರ ಸೂಚಿಸುತ್ತದೆ. ಪ್ರಾಣಿ ಪ್ಲಾಸ್ಟಿಕ್ ನುಂಗಿದೆ ಎಂದು ದೃಢೀಕರಿಸುವುದಿಲ್ಲ ಮತ್ತು ಪಶುವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.',
      },
    ],

    bottomTitle:
      'ಪಟ್ಟಿಯನ್ನು ಅಳವಡಿಸಿ, ಮಾನಿಟರ್ ತೆರೆಯಿರಿ ಮತ್ತು ಪ್ರಾಣಿ ಏನು ಜಗಿಯುತ್ತಿದೆ ಎಂದು ನೋಡಿ.',
    bottomBody:
      'ಮಾನಿಟರ್ ಪ್ರತಿ ಪಟ್ಟಿಯನ್ನು ಲೈವ್ ಆಗಿ ತೋರಿಸುತ್ತದೆ. ಯಾವ ಮೇಯುವ ಪ್ರದೇಶಗಳಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್ ಹೆಚ್ಚಾಗಿ ಕಂಡುಬರುತ್ತಿದೆ ಎಂಬುದನ್ನು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೋರಿಸುತ್ತದೆ.',
    bottomPrimary: 'ಲೈವ್ ಮಾನಿಟರ್ ತೆರೆಯಿರಿ',
    bottomSecondary: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ',
  },

  monitor: {
    eyebrow: 'ಕುತ್ತಿಗೆ ಪಟ್ಟಿ ಮೇಲ್ವಿಚಾರಣೆ',
    title: 'ಲೈವ್ ಪಟ್ಟಿ ಸ್ಥಿತಿ',
    subtitle:
      'ಪ್ರತಿ ಪಟ್ಟಿಯೂ ತನ್ನ ಸೆನ್ಸಾರ್ ಮಾಹಿತಿಯನ್ನು ಈ ಪುಟಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ. ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಯಾದಾಗ ಪ್ರಾಣಿಯ ಮೇಲೆ ಬಜರ್ ಸದ್ದು ಮಾಡುತ್ತದೆ ಮತ್ತು ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಮಾಲೀಕರಿಗೆ ಎಚ್ಚರಿಕೆ ಸಿಗುತ್ತದೆ.',
    pairBandBtn: 'ಪಟ್ಟಿ ಜೋಡಿಸಿ',
    pairTitle: 'ಕುತ್ತಿಗೆ ಪಟ್ಟಿಯನ್ನು ಜೋಡಿಸಿ',
    pairDesc:
      'ಪಟ್ಟಿಯ ಮೇಲೆ ಮುದ್ರಿಸಿರುವ ID ಮತ್ತು ಅದು ಅಳವಡಿಸಲಾದ ಪ್ರಾಣಿಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ. ಮೊದಲ ಮಾಹಿತಿ ಬಂದ ತಕ್ಷಣ ಮಾಲೀಕರಿಗೆ ಎಚ್ಚರಿಕೆಗಳು ಬರಲು ಪ್ರಾರಂಭಿಸುತ್ತವೆ.',
    fieldBandId: 'ಪಟ್ಟಿ ID',
    fieldCowName: 'ಹಸುವಿನ ಹೆಸರು',
    fieldEarTag: 'ಕಿವಿ ಟ್ಯಾಗ್',
    fieldOwner: 'ಮಾಲೀಕರು',
    fieldZone: 'ಮೇಯುವ ಪ್ರದೇಶ',
    pairSubmit: 'ಪಟ್ಟಿ ಜೋಡಿಸಿ',
    pairErrorGeneric: 'ಪಟ್ಟಿಯನ್ನು ಜೋಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    pairSuccess: (cow, id) => `${cow} ಈಗ ಪಟ್ಟಿ ${id} ಅನ್ನು ಧರಿಸಿದೆ.`,

    kpiPaired: 'ಜೋಡಿಸಲಾದ ಪಟ್ಟಿಗಳು',
    kpiBuzzing: 'ಈಗ ಸದ್ದು ಮಾಡುತ್ತಿರುವ ಬಜರ್‌ಗಳು',
    kpiOpen: 'ಬಾಕಿ ಇರುವ ಎಚ್ಚರಿಕೆಗಳು',
    bandsInField: 'ಕ್ಷೇತ್ರದಲ್ಲಿರುವ ಪಟ್ಟಿಗಳು',
    bandsInFieldSub: 'ಪ್ರತಿ ಪಟ್ಟಿಯ ಹಸು, ಮೇಯುವ ಪ್ರದೇಶ ಮತ್ತು ಇತ್ತೀಚಿನ ಮಾಹಿತಿ.',
    analyticsLink: 'ವಿಶ್ಲೇಷಣೆ',
    noBandsTitle: 'ಇನ್ನೂ ಯಾವುದೇ ಪಟ್ಟಿ ಜೋಡಿಸಲಾಗಿಲ್ಲ',
    noBandsBody:
      'ಪ್ರಾಣಿಗೆ ಪಟ್ಟಿ ಅಳವಡಿಸಿ ನಂತರ ಸಾಧನದಲ್ಲಿರುವ ID ಯೊಂದಿಗೆ ಇಲ್ಲಿ ಜೋಡಿಸಿ. ಮಾಹಿತಿ ಬರಲು ಪ್ರಾರಂಭಿಸಿದ ನಂತರ ಲೈವ್ ಸ್ಥಿತಿ ಕಾಣಿಸುತ್ತದೆ.',

    tagPrefix: 'ಟ್ಯಾಗ್',
    batterySuffix: '% ಬ್ಯಾಟರಿ',
    lastReading: 'ಕೊನೆಯ ಓದು',
    noReadingYet: 'ಇನ್ನೂ ಯಾವುದೇ ಮಾಹಿತಿ ಬಂದಿಲ್ಲ.',
    buzzerAlertBanner: 'ಪಟ್ಟಿಯಲ್ಲಿ ಬಜರ್ ಸದ್ದು ಮಾಡುತ್ತಿದೆ. ಮಾಲೀಕರಿಗೆ ಎಚ್ಚರಿಕೆ ನೀಡಲಾಗಿದೆ.',
    testReadingLabel: 'ಪರೀಕ್ಷಾ ಓದು ಕಳುಹಿಸಿ',
    btnPlastic: 'ಪ್ಲಾಸ್ಟಿಕ್',
    btnNormalFeed: 'ಸಾಮಾನ್ಯ ಮೇವು',
    btnSilence: 'ಬಜರ್ ನಿಲ್ಲಿಸಿ',

    ownerAlertsTitle: 'ಮಾಲೀಕರ ಎಚ್ಚರಿಕೆಗಳು',
    ownerAlertsSub: 'ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಮಾಲೀಕರಿಗೆ ತಲುಪಿದ ಸಂದೇಶಗಳು',
    openSuffix: 'ಬಾಕಿ',
    noAlertsTitle: 'ಇನ್ನೂ ಯಾವುದೇ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ',
    noAlertsBody:
      'ಪಟ್ಟಿ ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಹಚ್ಚಿದಾಗ ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಮಾಲೀಕರ ಎಚ್ಚರಿಕೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
    btnSeen: 'ನೋಡಲಾಗಿದೆ',
    demoNote:
      'ಪ್ರದರ್ಶನಕ್ಕಾಗಿ, "ಪರೀಕ್ಷಾ ಓದು ಕಳುಹಿಸಿ" ಬಟನ್‌ಗಳು ಸೆನ್ಸಾರ್‌ನಂತೆ ಕಾರ್ಯನಿರ್ವಹಿಸಿ ಬಜರ್ ಮತ್ತು ಮಾಲೀಕರ ಎಚ್ಚರಿಕೆಯನ್ನು ಲೈವ್ ಆಗಿ ತೋರಿಸುತ್ತವೆ.',

    toastPlastic: (cow) => `${cow}: ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಯಾಗಿದೆ`,
    toastFeed: (cow) => `${cow}: ಸಾಮಾನ್ಯ ಮೇವು, ಪ್ಲಾಸ್ಟಿಕ್ ಇಲ್ಲ.`,
    toastSilenced: (cow) => `${cow} ಪಟ್ಟಿಯ ಬಜರ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ.`,
  },

  dashboard: {
    eyebrow: 'ಎಚ್ಚರಿಕೆ ವಿಶ್ಲೇಷಣೆ',
    title: 'ಪತ್ತೆಹಚ್ಚುವಿಕೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    subtitle:
      'ಪಟ್ಟಿಗಳು ಕಾಲಕ್ರಮೇಣ ಏನನ್ನು ಪತ್ತೆಹಚ್ಚಿವೆ: ಎಷ್ಟು ಬಾರಿ ಪ್ಲಾಸ್ಟಿಕ್ ಕಂಡುಬಂತು, ತೀವ್ರತೆ ಎಷ್ಟಿತ್ತು ಮತ್ತು ಯಾವ ಮೇಯುವ ಪ್ರದೇಶಗಳಿಗೆ ಮೊದಲು ಗಮನ ಬೇಕು.',
    kpis: {
      bands: { label: 'ಜೋಡಿಸಲಾದ ಪಟ್ಟಿಗಳು', note: 'ಪಟ್ಟಿ ಧರಿಸಿದ ಪ್ರಾಣಿಗಳು' },
      total: { label: 'ಪ್ಲಾಸ್ಟಿಕ್ ಎಚ್ಚರಿಕೆಗಳು', note: 'ದಾಖಲಾದ ಒಟ್ಟು ಪತ್ತೆಹಚ್ಚುವಿಕೆಗಳು' },
      open: { label: 'ಬಾಕಿ ಎಚ್ಚರಿಕೆಗಳು', note: 'ಇನ್ನೂ ದೃಢೀಕರಿಸಿಲ್ಲ' },
      today: { label: 'ಇಂದಿನ ಎಚ್ಚರಿಕೆಗಳು', note: 'ಮಧ್ಯರಾತ್ರಿಯಿಂದ' },
      buzzing: { label: 'ಈಗ ಆನ್ ಇರುವ ಬಜರ್‌ಗಳು', note: 'ಪ್ರಾಣಿಯನ್ನು ಎಚ್ಚರಿಸುತ್ತಿರುವ ಪಟ್ಟಿಗಳು' },
    },
    trendTitle: '14 ದಿನಗಳ ಪತ್ತೆಹಚ್ಚುವಿಕೆ',
    trendSub: 'ಪಟ್ಟಿಗಳು ನೀಡಿದ ಪ್ಲಾಸ್ಟಿಕ್ ಎಚ್ಚರಿಕೆಗಳು',
    alertsSeriesName: 'ಎಚ್ಚರಿಕೆಗಳು',
    severityTitle: 'ತೀವ್ರತೆಯ ವಿಂಗಡಣೆ',
    severitySub: 'ಮಾಹಿತಿ ಎಷ್ಟು ತುರ್ತಾಗಿತ್ತು',
    noDetectionsYet: 'ಇನ್ನೂ ಯಾವುದೇ ಪತ್ತೆಹಚ್ಚುವಿಕೆ ದಾಖಲಾಗಿಲ್ಲ.',
    zonesTitle: 'ಅತಿ ಹೆಚ್ಚು ಅಪಾಯದ ಮೇಯುವ ಪ್ರದೇಶಗಳು',
    zonesSub: 'ಪಟ್ಟಿಗಳು ಹೆಚ್ಚು ಬಾರಿ ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಹಚ್ಚಿದ ಸ್ಥಳಗಳು',
    noLocationData: 'ಇನ್ನೂ ಸ್ಥಳದ ಮಾಹಿತಿ ಇಲ್ಲ.',
    detectionsAcrossAll: (count) =>
      `ಎಲ್ಲಾ ಪಟ್ಟಿಗಳಿಂದ ಒಟ್ಟು ${count} ಪತ್ತೆಹಚ್ಚುವಿಕೆಗಳು.`,
    latestAlertsTitle: 'ಇತ್ತೀಚಿನ ಎಚ್ಚರಿಕೆಗಳು',
    latestAlertsSub: (shown, total) =>
      `ದಾಖಲಾದ ${total} ಪತ್ತೆಹಚ್ಚುವಿಕೆಗಳಲ್ಲಿ ಇತ್ತೀಚಿನ ${shown}.`,
    allReportsLink: 'ಎಲ್ಲಾ ವರದಿಗಳು',
    emptyTitle: 'ಇನ್ನೂ ಯಾವುದೇ ಪತ್ತೆಹಚ್ಚುವಿಕೆ ದಾಖಲಾಗಿಲ್ಲ',
    emptyBody:
      'ಎಚ್ಚರಿಕೆಗಳನ್ನು ನೋಡಲು ಲೈವ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಪಟ್ಟಿ ಜೋಡಿಸಿ ಪರೀಕ್ಷಾ ಓದು ಕಳುಹಿಸಿ.',
    tableHeaders: {
      cow: 'ಹಸು',
      band: 'ಪಟ್ಟಿ',
      zone: 'ಮೇಯುವ ಪ್ರದೇಶ',
      severity: 'ತೀವ್ರತೆ',
      confidence: 'ನಿಖರತೆ',
      when: 'ಸಮಯ',
      ownerAlert: 'ಮಾಲೀಕರ ಎಚ್ಚರಿಕೆ',
    },
    statusAcknowledged: 'ದೃಢೀಕರಿಸಲಾಗಿದೆ',
    statusWaiting: 'ಕಾಯುತ್ತಿದೆ',
  },

  protection: {
    eyebrow: 'ಗೋ ಸಂರಕ್ಷಣೆ',
    title: 'ಪ್ಲಾಸ್ಟಿಕ್ ಹಸುವಿನ ಹೊಟ್ಟೆಯಿಂದ ಹೊರಹೋಗುವುದಿಲ್ಲ. ಅಲ್ಲಿಯೇ ಉಳಿಯುತ್ತದೆ.',
    body: 'ಹಸುವಿನ ಹೊಟ್ಟೆ ಹುಲ್ಲಿಗಾಗಿ ನಿರ್ಮಾಣವಾಗಿದೆ, ಪ್ಲಾಸ್ಟಿಕ್‌ಗಾಗಿ ಅಲ್ಲ. ಒಮ್ಮೆ ನುಂಗಿದರೆ ಅದು ಜೀರ್ಣವಾಗುವುದಿಲ್ಲ ಮತ್ತು ಆರೋಗ್ಯವಂತ ಪ್ರಾಣಿಯನ್ನು ನಿಧಾನವಾಗಿ ಅಪಾಯಕ್ಕೆ ತಳ್ಳುತ್ತದೆ. ಒಳಗೆ ಏನಾಗುತ್ತದೆ, ಹೇಗೆ ಗುರುತಿಸುವುದು ಮತ್ತು ಬೀದಿಯಲ್ಲಿ ಏನು ಬದಲಾಯಿಸಬೇಕು ಎಂಬುದನ್ನು ಈ ಪುಟ ವಿವರಿಸುತ್ತದೆ.',
    chips: ['ರೂಮೆನ್ ಅಡಚಣೆ', 'ಕಡಿಮೆ ಹಾಲಿನ ಇಳುವರಿ', 'ತಡೆಗಟ್ಟಬಹುದಾಗಿದೆ'],
    vetAlt: 'ಸ್ಟೆತೊಸ್ಕೋಪ್‌ನೊಂದಿಗೆ ಹಾಲುಗೊಡುವ ಹಸುವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಿರುವ ಪಶುವೈದ್ಯೆ',

    insideEyebrow: 'ಒಳಗೆ ಏನಾಗುತ್ತದೆ',
    insideTitle: 'ಒಂದು ನುಂಗಿದ ಬ್ಯಾಗ್‌ನಿಂದ ಮುಚ್ಚಿದ ಹೊಟ್ಟೆಯವರೆಗೆ.',
    steps: [
      {
        title: 'ಸೇವನೆ',
        body: 'ಆಹಾರ ತ್ಯಾಜ್ಯದೊಂದಿಗೆ ಪ್ಲಾಸ್ಟಿಕ್ ನುಂಗಲಾಗುತ್ತದೆ. ಆಹಾರ ಅಂಟಿಕೊಂಡಾಗ ಕ್ಯಾರಿ ಬ್ಯಾಗ್ ಮತ್ತು ತರಕಾರಿ ಸಿಪ್ಪೆಯನ್ನು ಹಸುಗಳು ಬೇರ್ಪಡಿಸಲಾರವು.',
      },
      {
        title: 'ಸಂಗ್ರಹಣೆ',
        body: 'ಪ್ಲಾಸ್ಟಿಕ್ ಜೀರ್ಣವಾಗುವುದಿಲ್ಲ. ಅದು ವಾರಗಳ ಕಾಲ ಹೊಟ್ಟೆಯಲ್ಲಿ ಉಳಿದು ನಾರಿನೊಂದಿಗೆ ಗಟ್ಟಿಯಾದ ಗಂಟಾಗಿ ಸೇರಿಕೊಳ್ಳುತ್ತದೆ.',
      },
      {
        title: 'ರೂಮೆನ್ ಅಡಚಣೆ',
        body: 'ಆ ಗಂಟು ಸಾಮಾನ್ಯ ಹರಿವನ್ನು ತಡೆಯುತ್ತದೆ. ಜೀರ್ಣಕ್ರಿಯೆ ನಿಧಾನವಾಗಿ ಪ್ರಾಣಿ ಮೆಲುಕು ಹಾಕುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ.',
      },
      {
        title: 'ಆರೋಗ್ಯ ಕ್ಷೀಣತೆ',
        body: 'ಹಸಿವು ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಹಾಲಿನ ಇಳುವರಿ ಕುಸಿಯುತ್ತದೆ, ಹೊಟ್ಟೆ ಉಬ್ಬುತ್ತದೆ ಮತ್ತು ತೂಕ ಇಳಿಯುತ್ತದೆ. ಚಿಕಿತ್ಸೆ ಇಲ್ಲದಿದ್ದರೆ ಪ್ರಾಣಾಪಾಯವಾಗಬಹುದು.',
      },
    ],

    signsEyebrow: 'ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳು',
    signsTitle: 'ಗೋಪಾಲಕರು ಅಥವಾ ಸ್ವಯಂಸೇವಕರು ಗಮನಿಸಬೇಕಾದವು',
    signsBody:
      'ಅಡಚಣೆ ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಹಾಗಾಗಿ ಆರಂಭಿಕ ಲಕ್ಷಣಗಳು ನಡವಳಿಕೆಯಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ. ಕಸದ ರಾಶಿಯ ಬಳಿ ಇಂತಹ ಲಕ್ಷಣಗಳಿರುವ ಯಾವುದೇ ಪ್ರಾಣಿಯನ್ನು ಪಶುವೈದ್ಯರಿಗೆ ತೋರಿಸಿ.',
    signs: [
      'ಹಸಿವು ಹಠಾತ್ತಾಗಿ ಕಡಿಮೆಯಾಗುವುದು ಅಥವಾ ಮೇವು ನಿರಾಕರಣೆ',
      'ಪದೇ ಪದೇ ಹೊಟ್ಟೆ ಉಬ್ಬುವುದು',
      'ಮೆಲುಕು ಹಾಕುವುದು ಕಡಿಮೆಯಾಗುವುದು ಅಥವಾ ನಿಲ್ಲುವುದು',
      'ಒಣಗಿದ, ಗಟ್ಟಿಯಾದ ಅಥವಾ ಕಡಿಮೆ ಸಗಣಿ',
      'ಹಾಲುಗೊಡುವ ಹಸುವಿನಲ್ಲಿ ಹಾಲಿನ ಇಳುವರಿ ಕುಸಿತ',
      'ತೂಕ ಇಳಿಕೆ ಮತ್ತು ಮಂಕಾಗಿರುವುದು',
    ],

    preventionEyebrow: 'ತಡೆಗಟ್ಟುವಿಕೆ',
    preventionTitle: 'ಪ್ಲಾಸ್ಟಿಕ್‌ ಅನ್ನು ಹೊಟ್ಟೆಯಿಂದ ದೂರವಿಡುವ ನಾಲ್ಕು ಅಭ್ಯಾಸಗಳು',
    preventionCards: [
      {
        title: 'ಪ್ಲಾಸ್ಟಿಕ್‌ನಲ್ಲಿ ಆಹಾರ ಕೊಡಬೇಡಿ',
        body: 'ಉಳಿದ ಆಹಾರವನ್ನು ತೆಳು ಕ್ಯಾರಿ ಬ್ಯಾಗ್‌ನಲ್ಲಿ ಕೊಡಬೇಡಿ. ಸ್ಟೀಲ್ ಅಥವಾ ಮರುಬಳಕೆ ಪಾತ್ರೆಯಲ್ಲಿ ನೀಡಿ ಬ್ಯಾಗ್‌ ಅನ್ನು ವಾಪಸ್ ತೆಗೆದುಕೊಳ್ಳಿ.',
      },
      {
        title: 'ಮುಚ್ಚಿದ, ವಿಂಗಡಿಸಿದ ತೊಟ್ಟಿಗಳು',
        body: 'ಹಸಿ ತ್ಯಾಜ್ಯ ಮತ್ತು ಒಣ ಪ್ಲಾಸ್ಟಿಕ್‌ಗಾಗಿ ಮುಚ್ಚಳವಿರುವ ಬೇರೆ ಬೇರೆ ತೊಟ್ಟಿಗಳನ್ನು ಬಳಸಿ.',
      },
      {
        title: 'ಹಾಟ್‌ಸ್ಪಾಟ್ ಬೇಗ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
        body: 'ಅದೇ ದಿನ ತೆಗೆದ ಪ್ಲಾಸ್ಟಿಕ್ ರಾಶಿಯನ್ನು ಯಾವ ಪ್ರಾಣಿಯೂ ತಿನ್ನುವುದಿಲ್ಲ. ಈ ಆ್ಯಪ್ ಮೂಲಕ ಹಾಟ್‌ಸ್ಪಾಟ್ ದಾಖಲಿಸಿ.',
      },
      {
        title: 'ಲಕ್ಷಣ ಕಂಡ ತಕ್ಷಣ ಕ್ರಮ',
        body: 'ಅಡಚಣೆಯ ಲಕ್ಷಣಗಳು ಕಾಣಿಸಿದರೆ ತಕ್ಷಣ ಪಶುವೈದ್ಯರನ್ನು ಕರೆಸಿ. ಆರಂಭಿಕ ಚಿಕಿತ್ಸೆ ಜೀವ ಉಳಿಸುತ್ತದೆ.',
      },
    ],

    wasteEyebrow: 'ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆ',
    wasteTitle: 'ಕೇವಲ ಪ್ರಾಣಿಗಷ್ಟೇ ಅಲ್ಲ, ಬೀದಿಗೆ ಬೇಕಾದ ಶಿಫಾರಸುಗಳು.',
    wasteBody:
      'ತ್ಯಾಜ್ಯವನ್ನು ಸಂಗ್ರಹಿಸುವ ಮೊದಲು ಹೇಗೆ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ ಎಂಬುದರಿಂದಲೇ ಪ್ಲಾಸ್ಟಿಕ್ ಜಾನುವಾರುಗಳಿಗೆ ತಲುಪುತ್ತದೆ. ವಾರ್ಡ್, ಪಂಚಾಯಿತಿ ಅಥವಾ ಕ್ಯಾಂಪಸ್ ಮಾಡಬಹುದಾದ ಪ್ರಾಯೋಗಿಕ ಬದಲಾವಣೆಗಳು ಇವು.',
    wasteTip: 'ಸ್ವಚ್ಛತೆಯೊಂದಿಗೆ ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆಯನ್ನೂ ಜೋಡಿಸಿ, ಇಲ್ಲದಿದ್ದರೆ ಕೆಲವೇ ದಿನಗಳಲ್ಲಿ ಅದೇ ರಾಶಿ ಮತ್ತೆ ಬರುತ್ತದೆ.',
    recommendations: [
      'ಮೂಲದಲ್ಲಿಯೇ ವಿಂಗಡಿಸಿ: ಪ್ರತಿ ಮನೆ, ಅಂಗಡಿ ಮತ್ತು ಹೋಟೆಲ್‌ನಲ್ಲಿ ಹಸಿ ಆಹಾರ ತ್ಯಾಜ್ಯವನ್ನು ಒಣ ಪ್ಲಾಸ್ಟಿಕ್‌ನಿಂದ ಬೇರ್ಪಡಿಸಿ.',
      'ಮಾರುಕಟ್ಟೆ ಅಂಚು ಮತ್ತು ವೃತ್ತಗಳಲ್ಲಿ ತೆರೆದ ಕಸ ಎಸೆಯುವ ಬದಲು ಮುಚ್ಚಿದ ಸಮುದಾಯ ತೊಟ್ಟಿಗಳನ್ನು ಇಡಿ.',
      'ತೊಟ್ಟಿಗಳು ತುಂಬಿ ರಸ್ತೆಗೆ ಚೆಲ್ಲುವ ಮೊದಲೇ ಖಾಲಿಯಾಗುವಂತೆ ನಿಗದಿತ ಸಂಗ್ರಹಣಾ ವೇಳಾಪಟ್ಟಿ ಇಡಿ.',
      'ಜಾನುವಾರುಗಳಿಗೆ ಆಹಾರ ಹಾಕುವ ಸ್ಥಳಗಳನ್ನು ಕಸದ ತೊಟ್ಟಿ, ಚರಂಡಿ ಮತ್ತು ಡಂಪಿಂಗ್ ಗ್ರೌಂಡ್‌ನಿಂದ ದೂರವಿಡಿ.',
      'ದಾಖಲಾದ ಅತಿ ಅಪಾಯದ ಸ್ಥಳಗಳಲ್ಲಿ ಮಾಸಿಕ ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನ ನಡೆಸಿ ಫಲಿತಾಂಶವನ್ನು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ದಾಖಲಿಸಿ.',
    ],

    honestNoteTitle: 'ಪ್ರಾಮಾಣಿಕ ಟಿಪ್ಪಣಿ',
    honestNoteBody:
      'ಈ ಪುಟವು ಶೈಕ್ಷಣಿಕ ಯೋಜನೆಗಾಗಿ ವ್ಯಾಪಕವಾಗಿ ವರದಿಯಾದ ಪಶುವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ನೀಡುತ್ತದೆ. ಇದು ರೋಗನಿರ್ಣಯವಲ್ಲ. ಶಂಕಿತ ಅಡಚಣೆಯನ್ನು ಅರ್ಹ ಪಶುವೈದ್ಯರಿಂದಲೇ ಪರೀಕ್ಷಿಸಬೇಕು.',
    ctaAwareness: 'ಸಮುದಾಯ ಜಾಗೃತಿ',
    preventionMotto: 'ಚಿಕಿತ್ಸೆಗಿಂತ ತಡೆಗಟ್ಟುವಿಕೆಯೇ ಉತ್ತಮ',
  },

  awareness: {
    eyebrow: 'ಜಾಗೃತಿ',
    title: 'ಪ್ಲಾಸ್ಟಿಕ್ ಮುಕ್ತ ಬೀದಿ ಎಂದರೆ ಜಾನುವಾರುಗಳಿಗೆ ಸುರಕ್ಷಿತ ಬೀದಿ.',
    subtitle:
      'ಜಾಗೃತಿಯೇ ಅತ್ಯಂತ ಸುಲಭವಾದ ಪರಿಹಾರ. ಮಾರುಕಟ್ಟೆ, ಶಾಲೆ, ಹೈನುಗಾರಿಕೆ ಶೆಡ್ ಮತ್ತು ನಿವಾಸಿಗಳ ಸಭೆಗಳಲ್ಲಿ ಬಳಸಲು ಈ ಪೋಸ್ಟರ್‌ಗಳು, ಅಭಿಯಾನ ಕಲ್ಪನೆಗಳು ಮತ್ತು ನಾಗರಿಕ ಸಲಹೆಗಳನ್ನು ಬರೆಯಲಾಗಿದೆ.',
    postersTitle: 'ಅಭಿಯಾನ ಪೋಸ್ಟರ್‌ಗಳು',
    postersSub:
      'A3 ಗಾತ್ರದಲ್ಲಿ ಮುದ್ರಿಸಿ ಕಸ ಎಸೆಯುವ ಸ್ಥಳಗಳಲ್ಲಿ ಅಂಟಿಸಿ: ಟೀ ಅಂಗಡಿ, ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ, ಬಸ್ ನಿಲ್ದಾಣ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಶೆಡ್‌ಗಳು.',
    postersBadge: 'ಪ್ಲಾಸ್ಟಿಕ್ ಮುಕ್ತ ಬೀದಿ ಅಭಿಯಾನ',
    posters: [
      {
        kicker: 'ಅಭಿಯಾನ ಪೋಸ್ಟರ್ 01',
        title: 'ಪ್ಲಾಸ್ಟಿಕ್ ಮುಕ್ತ ಬೀದಿಗಳು',
        body: 'ಸ್ವಚ್ಛ ರಸ್ತೆ ಬದಿಯೇ ಸುರಕ್ಷಿತ ಮೇಯುವ ಸ್ಥಳ. ಸಂಜೆಯೊಳಗೆ ಪ್ಲಾಸ್ಟಿಕ್ ಗುಡಿಸಿ ತೊಟ್ಟಿಗೆ ಹಾಕಿ.',
        alt: 'ಪ್ಲಾಸ್ಟಿಕ್ ಮುಕ್ತ ಬೀದಿಗಳ ಜಾಗೃತಿ ಪೋಸ್ಟರ್',
      },
      {
        kicker: 'ಅಭಿಯಾನ ಪೋಸ್ಟರ್ 02',
        title: 'ಮೂಲದಲ್ಲಿಯೇ ವಿಂಗಡಿಸಿ',
        body: 'ಒಂದು ತೊಟ್ಟಿಯಲ್ಲಿ ಹಸಿ ತ್ಯಾಜ್ಯ, ಇನ್ನೊಂದರಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್. ಎರಡು ತೊಟ್ಟಿಗಳಿದ್ದರೆ ಸಾಕು.',
        alt: 'ಮೂಲದಲ್ಲಿಯೇ ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆ ಜಾಗೃತಿ ಪೋಸ್ಟರ್',
      },
    ],
    pillars: [
      {
        title: 'ಅಗತ್ಯವಿರುವಲ್ಲೇ ಹೇಳಿ',
        body: 'ಟೀ ಅಂಗಡಿ, ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಡೈರಿ ಶೆಡ್‌ಗಳಲ್ಲಿನ ಪೋಸ್ಟರ್‌ಗಳು ಪ್ರತಿದಿನ ತ್ಯಾಜ್ಯ ನಿರ್ವಹಿಸುವವರನ್ನು ತಲುಪುತ್ತವೆ.',
      },
      {
        title: 'ಸಾಮೂಹಿಕ ಪ್ರಯತ್ನ',
        body: 'ಒಂದು ಮನೆ ವಿಂಗಡಿಸಿದರೆ ಬದಲಾವಣೆ ಕಡಿಮೆ. ಇಡೀ ಬೀದಿ ಒಟ್ಟಾಗಿ ಮಾಡಿದರೆ ರಾಶಿಯೇ ಬದಲಾಗುತ್ತದೆ.',
      },
      {
        title: 'ಮೊದಲು ಪ್ರಾಣಿಯನ್ನು ರಕ್ಷಿಸಿ',
        body: 'ಜಾನುವಾರುಗಳು ತಾವೇ ಏನು ತಿನ್ನಬೇಕು ಎಂದು ಆರಿಸಲಾರವು. ಆ ಆಯ್ಕೆ ಕಸ ಎಸೆಯುವ ಜನರ ಕೈಯಲ್ಲಿದೆ.',
      },
    ],
    tipsEyebrow: 'ನಾಗರಿಕರಿಗೆ ಸಲಹೆಗಳು',
    tipsTitle: 'ಈ ವಾರವೇ ಯಾರಾದರೂ ಪ್ರಾರಂಭಿಸಬಹುದಾದ ಆರು ವಿಷಯಗಳು.',
    tips: [
      {
        title: 'ಬಟ್ಟೆ ಚೀಲವನ್ನು ಒಯ್ಯಿರಿ',
        body: 'ಒಬ್ಬರು ಮರುಬಳಕೆ ಚೀಲ ಬಳಸಿದರೆ ವರ್ಷಕ್ಕೆ ನೂರಾರು ತೆಳು ಪ್ಲಾಸ್ಟಿಕ್ ಬ್ಯಾಗ್‌ಗಳು ಬೀದಿಯಿಂದ ತಪ್ಪುತ್ತವೆ.',
      },
      {
        title: 'ಪ್ಲಾಸ್ಟಿಕ್‌ನಲ್ಲಿ ಆಹಾರ ನೀಡಬೇಡಿ',
        body: 'ಉಳಿದ ಆಹಾರವನ್ನು ಪಾತ್ರೆಯಲ್ಲಿ ನೀಡಿ, ಕ್ಯಾರಿ ಬ್ಯಾಗ್‌ನಲ್ಲಿ ಬೇಡ. ಬ್ಯಾಗ್‌ ಅನ್ನು ಮನೆಗೆ ವಾಪಸ್ ತೆಗೆದುಕೊಳ್ಳಿ.',
      },
      {
        title: 'ಯಾವಾಗಲೂ ಎರಡು ತೊಟ್ಟಿಗಳು',
        body: 'ಮನೆಯಲ್ಲಿ ಹಸಿ ತ್ಯಾಜ್ಯ ಮತ್ತು ಒಣ ಪ್ಲಾಸ್ಟಿಕ್ ಬೇರೆ ಇಡಿ; ಅವು ರಸ್ತೆಯಲ್ಲಿ ಬೆರೆಯದಿರಲಿ.',
      },
      {
        title: 'ವರದಿ ಮಾಡಿ, ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ',
        body: 'ತುಂಬಿದ ತೊಟ್ಟಿ ಅಥವಾ ಪ್ಲಾಸ್ಟಿಕ್ ಹಾಟ್‌ಸ್ಪಾಟ್‌ನ ಫೋಟೋ ತೆಗೆದು ಕ್ಯಾಟಲ್‌ಕೇರ್ AI ನಲ್ಲಿ ದಾಖಲಿಸಿ.',
      },
      {
        title: 'ವಾರಕ್ಕೆ ಒಂದು ಸ್ಥಳ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
        body: 'ಬೀದಿಯ ಒಂದು ಭಾಗವನ್ನು ದತ್ತು ಪಡೆಯಿರಿ. ವಾರಕ್ಕೆ ಹತ್ತು ನಿಮಿಷ ಸಾಕು.',
      },
      {
        title: 'ವ್ಯಾಪಾರಿಗಳೊಂದಿಗೆ ಮಾತನಾಡಿ',
        body: 'ಜಾನುವಾರು ಓಡಾಡುವ ಮಾರ್ಗದ ಅಂಗಡಿಯವರು ಏಕಬಳಕೆ ಪ್ಲಾಸ್ಟಿಕ್ ತಡೆಯಲು ಉತ್ತಮ ಸಹಾಯಕರಾಗುತ್ತಾರೆ.',
      },
    ],
    bottomTitle: 'ದಾಖಲೆಯೊಂದಿಗೆ ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನ ಪ್ರಾರಂಭಿಸಿ.',
    bottomBody:
      'ಸ್ಥಳವನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ, ಯಾವ ಪಟ್ಟಿಗಳು ಅಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಹಚ್ಚಿದ್ದವು ಎಂದು ಪರಿಶೀಲಿಸಿ. ದಾಖಲಿತ ಎಚ್ಚರಿಕೆಯನ್ನು ವಾರ್ಡ್ ಕಚೇರಿ ನಿರ್ಲಕ್ಷಿಸುವುದು ಕಷ್ಟ.',
    bottomPrimary: 'ಲೈವ್ ಮಾನಿಟರ್ ತೆರೆಯಿರಿ',
    bottomSecondary: 'ಗೋ ಸಂರಕ್ಷಣೆ ಮಾರ್ಗದರ್ಶಿ',
  },

  reports: {
    eyebrow: 'ಪತ್ತೆಹಚ್ಚುವಿಕೆ ವರದಿಗಳು',
    title: 'ಎಚ್ಚರಿಕೆ ದಾಖಲೆಗಳು',
    subtitle:
      'ಪಟ್ಟಿಗಳು ನೀಡಿದ ಪ್ರತಿ ಪ್ಲಾಸ್ಟಿಕ್ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಅದರ ಹಿಂದಿನ ಸೆನ್ಸಾರ್ ಮಾಹಿತಿ. ಪೂರ್ಣ ವಿವರ ನೋಡಲು ದಾಖಲೆ ತೆರೆಯಿರಿ ಅಥವಾ ಪಶುವೈದ್ಯರು ಅಥವಾ ವಾರ್ಡ್ ಕಚೇರಿಗೆ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
    savedTitle: 'ಉಳಿಸಿದ ವರದಿಗಳು',
    savedCount: (n) => `ದಾಖಲೆಯಲ್ಲಿ ${n} ಪತ್ತೆಹಚ್ಚುವಿಕೆಗಳು`,
    emptyTitle: 'ತೋರಿಸಲು ಯಾವುದೇ ವರದಿಗಳಿಲ್ಲ',
    emptyBody:
      'ಪಟ್ಟಿ ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಹಚ್ಚಿದ ಪ್ರತಿ ಬಾರಿಯೂ ವರದಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರಚನೆಯಾಗುತ್ತದೆ. ಒಂದನ್ನು ನೋಡಲು ಲೈವ್ ಮಾನಿಟರ್‌ನಿಂದ ಪರೀಕ್ಷಾ ಓದು ಕಳುಹಿಸಿ.',
    emptyCta: 'ಲೈವ್ ಮಾನಿಟರ್‌ಗೆ ಹೋಗಿ',
    bandPrefix: 'ಪಟ್ಟಿ',
    btnPdf: 'PDF',
    labelDetected: 'ಪತ್ತೆಯಾದದ್ದು',
    labelConfidence: 'ನಿಖರತೆ',
    labelBuzzer: 'ಬಜರ್',
    buzzerYes: 'ಸದ್ದು ಮಾಡಿದೆ',
    buzzerNo: 'ಸದ್ದು ಮಾಡಿಲ್ಲ',
    labelOwner: 'ಮಾಲೀಕರು',
    sensorHeading: 'ಸೆನ್ಸಾರ್ ಓದು',
    chewPressure: 'ಜಗಿಯುವ ಒತ್ತಡ',
    salivaMoisture: 'ಲಾಲಾರಸದ ತೇವಾಂಶ',
    neckTemp: 'ಕುತ್ತಿಗೆ ತಾಪಮಾನ',
    ownerAlertHeading: 'ಮಾಲೀಕರಿಗೆ ಕಳುಹಿಸಿದ ಎಚ್ಚರಿಕೆ',
    acknowledgedAt: (date) => `${date} ರಂದು ದೃಢೀಕರಿಸಲಾಗಿದೆ`,
    waitingOwner: 'ಮಾಲೀಕರ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ.',
    nextStepsHeading: 'ಶಿಫಾರಸು ಮಾಡಲಾದ ಮುಂದಿನ ಕ್ರಮಗಳು',
    nextSteps: {
      high: [
        'ಪ್ರಾಣಿಯನ್ನು ತಕ್ಷಣ ಕಸದ ಸ್ಥಳದಿಂದ ದೂರ ಕರೆದೊಯ್ದು ಬಾಯಿಯಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್ ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
        'ಹಿಂಡು ಮರಳುವ ಮೊದಲೇ ಮೇಯುವ ಪ್ರದೇಶದ ಪ್ಲಾಸ್ಟಿಕ್ ತೆಗೆದುಹಾಕಿ.',
        'ಮುಂದಿನ 48 ಗಂಟೆಗಳ ಕಾಲ ಜೊಲ್ಲು, ಹೊಟ್ಟೆ ಉಬ್ಬರ ಅಥವಾ ಹಸಿವು ಕಡಿಮೆಯಾಗುವುದನ್ನು ಗಮನಿಸಿ.',
        'ಪ್ರಾಣಿ ಮೆಲುಕು ಹಾಕುವುದನ್ನು ನಿಲ್ಲಿಸಿದರೆ ಅಥವಾ ಮಂಕಾದರೆ ಪಶುವೈದ್ಯರನ್ನು ಕರೆಸಿ.',
      ],
      medium: [
        'ಪಟ್ಟಿ ಗುರುತಿಸಿದ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸಿ ಬಿಡಿ ಪ್ಲಾಸ್ಟಿಕ್ ತೆಗೆದುಹಾಕಿ.',
        'ದಿನದ ಉಳಿದ ಸಮಯ ಪ್ರಾಣಿಯನ್ನು ಆ ರಸ್ತೆ ಬದಿಯಿಂದ ದೂರವಿಡಿ.',
        'ಕಸ ಸಂಗ್ರಹಣಾ ತಂಡಕ್ಕೆ ತಿಳಿಸಲು ಸ್ಥಳವನ್ನು ಗುರುತು ಹಾಕಿಕೊಳ್ಳಿ.',
      ],
      low: [
        'ದಿನವಿಡೀ ಪ್ರಾಣಿಯ ಮೇಯುವ ವಿಧಾನದ ಮೇಲೆ ನಿಗಾ ಇಡಿ.',
        'ಅದೇ ಮಾರ್ಗದಲ್ಲಿ ಕಾಣುವ ಯಾವುದೇ ಪ್ಲಾಸ್ಟಿಕ್‌ ಅನ್ನು ತೆಗೆದುಹಾಕಿ.',
      ],
    },
    footnote:
      'ಪಟ್ಟಿ ಜಗಿಯುವ ವಿಧಾನವನ್ನು ಮಾತ್ರ ಗುರುತಿಸುತ್ತದೆ; ಪ್ರಾಣಿ ಪ್ಲಾಸ್ಟಿಕ್ ನುಂಗಿದೆ ಎಂದು ದೃಢೀಕರಿಸುವುದಿಲ್ಲ. ಪಶುವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಯೊಂದಿಗೆ ಈ ದಾಖಲೆಯನ್ನು ಬಳಸಿ.',
    toastDownloaded: 'ವರದಿ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ.',
    toastDownloadError: 'ವರದಿಯನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  },

  alertMessage: (deviceId, cowName, zone) =>
    `${zone} ಬಳಿ ${cowName} ಮೇಲಿನ ಪಟ್ಟಿ ${deviceId} ನಿಂದ ಪ್ಲಾಸ್ಟಿಕ್ ಪತ್ತೆಯಾಗಿದೆ. ಪಟ್ಟಿಯ ಬಜರ್ ಸದ್ದು ಮಾಡುತ್ತಿದೆ.`,
  readingPaired: 'ಪಟ್ಟಿ ಜೋಡಿಸಲಾಗಿದೆ. ಮೊದಲ ಸೆನ್ಸಾರ್ ಮಾಹಿತಿಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ.',
  readingNormal: (conf) => `ಸಾಮಾನ್ಯ ಮೇವು ಜಗಿಯುವ ವಿಧಾನ (${conf}% ನಿಖರತೆ).`,
  readingPlastic: (conf) => `ಪ್ಲಾಸ್ಟಿಕ್ ರೀತಿಯ ಜಗಿಯುವ ವಿಧಾನ ಪತ್ತೆಯಾಗಿದೆ (${conf}% ನಿಖರತೆ).`,
  readingSilenced: 'ಮಾಲೀಕರಿಂದ ಬಜರ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'kn' ? 'kn' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: lang === 'kn' ? kn : en }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
