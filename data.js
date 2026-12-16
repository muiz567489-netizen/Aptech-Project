/* ==========================================================================
   ALPINE ASCENTS — WEBSITE DATA (data.js)
   All encyclopedia topics, records, clubs, camp stories, gallery media,
   latest developments, and safety guidelines stored locally so index.html
   works directly via file:// without requiring a server or fetch().
   ========================================================================== */

window.ALPINE_ASCENTS_DATA = {
  topics: [
    {
      id: 'history',
      label: 'History',
      eyebrow: 'Evolution of Alpinism',
      title: 'From Scientific Curiosity to High-Altitude Exploration',
      summary:
        'Mountaineering evolved from 18th-century scientific surveys in the European Alps into a global discipline combining technical rock, ice, and extreme-altitude endurance.',
      image: 'public/pictures/gear.jpg',
      imageAlt: 'Forged ice axe, climbing rope, brass altimeter, and modern carabiners on alpine granite',
      imageCaption:
        'Evolution of alpine hardware from forged hickory axes to dynamic ropes and ultralight protection.',
      highlights: [
        {
          period: '1786',
          heading: 'Birth of Modern Alpinism',
          detail:
            'Jacques Balmat and Michel-Gabriel Paccard completed the first recorded ascent of Mont Blanc (4,808 m), spurred by naturalist Horace-Bénédict de Saussure.',
        },
        {
          period: '1854–1865',
          heading: 'The Golden Age of Alpinism',
          detail:
            'British and Swiss climbers, joined by local Chamonix and Valais guides, summited major Alpine peaks including Monte Rosa, the Eiger, and the Matterhorn.',
        },
        {
          period: '1953',
          heading: 'First Ascent of Mount Everest',
          detail:
            'Tenzing Norgay and Sir Edmund Hillary reached the 8,848.86 m summit via the South Col route, inaugurating the Himalayan expedition era.',
        },
        {
          period: '1978–Present',
          heading: 'Clean & Lightweight Alpine Style',
          detail:
            "Reinhold Messner and Peter Habeler proved Everest could be climbed without supplemental oxygen, inspiring today's fast, low-impact alpine ascents.",
        },
      ],
    },
    {
      id: 'styles',
      label: 'Types & Styles',
      eyebrow: 'Climbing Methodologies',
      title: 'Distinct Styles Shaped by Terrain, Altitude, and Ethics',
      summary:
        'Because mountaineering has no single governing rulebook, climbers choose a style tailored to route length, objective hazards, and self-sufficiency ethics.',
      image: 'public/pictures/alpine-style.jpg',
      imageAlt: 'Mountaineer climbing steep snow and rock ridge using dual ice axes and crampons',
      imageCaption:
        'Alpine-style progression prioritizes speed, minimal fixed gear, and small self-contained teams.',
      highlights: [
        {
          period: 'Style 01',
          heading: 'Alpine Style',
          detail:
            'Small teams carry all food, shelter, and hardware in a single continuous push from base to summit without fixed ropes or stocked intermediate camps.',
        },
        {
          period: 'Style 02',
          heading: 'Expedition (Siege) Style',
          detail:
            'Employed on 7,000–8,000 m peaks using fixed lines, porters, and stocked high camps (Camp I–IV) to support acclimatization rotations over several weeks.',
        },
        {
          period: 'Style 03',
          heading: 'Mixed & Ice Mountaineering',
          detail:
            'Combining dry-tooling on rock with vertical water-ice or névé snow climbing on steep north faces and couloirs.',
        },
        {
          period: 'Style 04',
          heading: 'Ski Mountaineering (Skimo)',
          detail:
            'Ascending glaciated peaks with touring skis or splitboards and descending steep alpine faces and glaciers under ski control.',
        },
      ],
    },
    {
      id: 'techniques',
      label: 'Techniques',
      eyebrow: 'Core Field Craft',
      title: 'Movement, Rope Systems, and Glacier Rescue Fundamentals',
      summary:
        'Safe travel across snowfields, crevassed glaciers, and exposed ridges relies on disciplined footwork, reliable anchors, and practiced rescue mechanics.',
      image: 'public/pictures/glacier-team.jpg',
      imageAlt: 'Roped mountaineering team traversing a sunlit crevassed glacier plateau',
      imageCaption:
        'Maintaining proper rope spacing and taut coils is essential when crossing snow-bridged glaciers.',
      highlights: [
        {
          period: 'Footwork',
          heading: 'French & Front-Point Cramponing',
          detail:
            'Flat-footing (pied-à-plat) conserves calf energy on low-angle snow up to 35°, while front-pointing drives horizontal steel points into steeper ice.',
        },
        {
          period: 'Braking',
          heading: 'Ice Axe Self-Arrest',
          detail:
            'Immediate rotation onto the stomach with the axe pick anchored under the shoulder and cramponed feet lifted clear to halt a snow-slope slide.',
        },
        {
          period: 'Glacier Travel',
          heading: 'Rope Spacing & Kiwi Coils',
          detail:
            'Teams of 3–4 tie in 12–15 m apart with pre-tied friction hitches (Prusik or Autoblock) ready on the climbing rope for instant fall arrest.',
        },
        {
          period: 'Rescue',
          heading: '3:1 Z-Pulley & Drop-Loop Systems',
          detail:
            "Building snow-fluke or deadman anchors to transfer a fallen partner's load and haul them cleanly over a crevasse lip.",
        },
      ],
    },
    {
      id: 'sheltering',
      label: 'Sheltering',
      eyebrow: 'High-Altitude Refuge',
      title: 'Protective Shelters Engineered for Storm and Sub-Zero Exposure',
      summary:
        'At altitude, shelter is critical life-support equipment—protecting climbers from katabatic gusts, spindrift, and rapid radiative heat loss.',
      image: 'public/pictures/high-camp.jpg',
      imageAlt: 'Two bright yellow four-season geodesic tents glowing at twilight on a snowy ridge',
      imageCaption:
        'Four-season geodesic dome tents anchored with snow stakes and buried deadman guys withstand severe ridgeline winds.',
      highlights: [
        {
          period: 'High Camp',
          heading: '4-Season Geodesic Expedition Tents',
          detail:
            'Crossing DAC aluminum or carbon poles distribute heavy snow loads and 100 km/h winds; guy lines are anchored via buried ski tails or snow pickets.',
        },
        {
          period: 'Emergency',
          heading: 'Snow Caves & Quinzhees',
          detail:
            'Excavated into consolidated snowdrifts with a cold-air sump below the sleeping bench and a roof vent hole to prevent CO2 buildup.',
        },
        {
          period: 'Ultralight',
          heading: 'Bivouac (Bivy) Sacks & Ledges',
          detail:
            'Waterproof-breathable single-person sacks or suspended portaledges used on technical big walls where flat tent platforms do not exist.',
        },
        {
          period: 'Fixed',
          heading: 'Alpine Huts & Mountain Bothies',
          detail:
            'Staffed European refuges and unstaffed stone/timber shelters providing bunks, meltwater, and storm refuge along classic alpine corridors.',
        },
      ],
    },
    {
      id: 'hazards',
      label: 'Hazards',
      eyebrow: 'Risk Assessment & Mitigation',
      title: 'Recognizing Objective Dangers and Altitude Physiology',
      summary:
        'Mountain hazards are divided into objective dangers (terrain and weather) and subjective human factors (pacing, acclimatization, and decision-making).',
      image: 'public/pictures/ridge.jpg',
      imageAlt: 'Lead climber ascending an exposed granite ridge high above clouds',
      imageCaption:
        'Early alpine starts reduce exposure to afternoon rockfall, wet-snow instability, and convective storms.',
      highlights: [
        {
          period: 'High Risk · Medical',
          heading: 'Altitude Illness (AMS, HAPE, HACE)',
          detail:
            'Triggered by rapid ascent above 2,500 m. Prevented by limiting sleeping elevation gain to 300–500 m/day; immediate descent is the definitive treatment.',
        },
        {
          period: 'Critical · Snowpack',
          heading: 'Avalanches & Wind Slabs',
          detail:
            'Most common on 30°–45° slopes after heavy snowfall or wind loading. Carry transceiver, probe, and shovel, and read regional avalanche bulletins.',
        },
        {
          period: 'Severe · Thermal',
          heading: 'Hypothermia & Frostbite',
          detail:
            'Caused by wet insulation, wind chill, and peripheral vasoconstriction at altitude. Mitigated with vapor-barrier socks, layered shells, and hydration.',
        },
        {
          period: 'High Risk · Terrain',
          heading: 'Crevasse Falls, Seracs & Rockfall',
          detail:
            'Cross glaciers early when snow bridges are frozen solid; wear UIAA-certified helmets and minimize time under hanging ice cliffs.',
        },
      ],
    },
  ],

  records: [
    {
      id: 'rec-01',
      category: 'Eight-Thousanders',
      recordTitle: 'Highest Summit on Earth',
      peak: 'Mount Everest (Sagarmatha / Chomolungma)',
      metric: '8,848.86 m',
      holder: 'Tenzing Norgay & Sir Edmund Hillary (First Ascent)',
      year: '1953',
      notes: 'Completed via the Southeast Ridge on May 29, 1953; benchmark elevation surveyed jointly in 2020.',
    },
    {
      id: 'rec-02',
      category: 'Eight-Thousanders',
      recordTitle: 'First All-14 Eight-Thousanders Ascent',
      peak: 'All 14 Peaks > 8,000 m',
      metric: '14 Peaks (No O2)',
      holder: 'Reinhold Messner',
      year: '1986',
      notes: 'First person to summit all fourteen 8,000-meter peaks without supplemental bottled oxygen.',
    },
    {
      id: 'rec-03',
      category: 'Speed',
      recordTitle: 'Fastest Ascent of All 14 8,000ers',
      peak: 'Himalaya & Karakoram',
      metric: '92 Days',
      holder: 'Kristin Harila & Tenjen Lama Sherpa',
      year: '2023',
      notes: 'Summited all 14 eight-thousanders in 3 months and 1 day across Nepal, Pakistan, and Tibet.',
    },
    {
      id: 'rec-04',
      category: 'Milestones',
      recordTitle: 'Most Everest Summits',
      peak: 'Mount Everest',
      metric: '30 Summits',
      holder: 'Kami Rita Sherpa',
      year: '2024',
      notes: 'Record-holding Nepalese high-altitude guide with thirty verified ascents since 1994.',
    },
    {
      id: 'rec-05',
      category: 'Eight-Thousanders',
      recordTitle: 'First Winter Ascent of K2',
      peak: 'K2 (Chhogori)',
      metric: '8,611 m · Winter',
      holder: 'Nirmal Purja, Mingma G & 8 Nepalese Climbers',
      year: '2021',
      notes: 'Unified ten-climber Nepalese team completed the final unconquered 8,000er in winter conditions.',
    },
    {
      id: 'rec-06',
      category: 'Speed',
      recordTitle: 'Fastest Matterhorn Round-Trip',
      peak: 'Matterhorn (Hörnli Ridge)',
      metric: '2h 52m 02s',
      holder: 'Kilian Jornet',
      year: '2013',
      notes: 'Cervinia to summit and back in under three hours on a light alpine configuration.',
    },
    {
      id: 'rec-07',
      category: 'Milestones',
      recordTitle: 'First Woman to Summit Everest',
      peak: 'Mount Everest',
      metric: '8,848.86 m',
      holder: 'Junko Tabei',
      year: '1975',
      notes: 'Reached the summit on May 16, 1975, and later became the first woman to complete the Seven Summits.',
    },
    {
      id: 'rec-08',
      category: 'Milestones',
      recordTitle: 'Highest Technical Peak (Unclimbed)',
      peak: 'Gangkhar Puensum',
      metric: '7,570 m',
      holder: 'Protected / Unclimbed',
      year: '1994–Present',
      notes: 'Highest unclimbed mountain in the world; mountaineering in Bhutan above 6,000 m is prohibited.',
    },
  ],

  clubs: [
    {
      id: 'club-aai',
      name: 'Alpine Ascents International',
      region: 'North America',
      city: 'Seattle, Washington, USA',
      lat: 47.6205,
      lng: -122.3493,
      founded: 1986,
      elevationFocus: 'Denali, Rainier, Seven Summits',
      programs: ['6-Day Mountaineering School', 'Denali West Buttress', 'Everest & Cho Oyu'],
      description:
        'Flagship North American guiding organization setting international training standards on Mount Rainier, Denali, and Himalayan expeditions.',
      website: 'https://www.alpineascents.com',
      contact: 'info@alpineascents.example',
    },
    {
      id: 'club-chamonix',
      name: 'Compagnie des Guides de Chamonix',
      region: 'Europe',
      city: 'Chamonix-Mont-Blanc, France',
      lat: 45.9237,
      lng: 6.8694,
      founded: 1821,
      elevationFocus: 'Mont Blanc Massif & Alps',
      programs: ['Mont Blanc Three-Peaks', 'Chamonix–Zermatt Haute Route', 'Glacier Rescue Clinic'],
      description:
        'The oldest professional mountain guide association in the world, operating IFMGA-certified alpine, ice, and ski mountaineering programs.',
      website: 'https://www.chamonix-guides.com',
      contact: 'guides@chamonix.example',
    },
    {
      id: 'club-hmi',
      name: 'Himalayan Mountaineering Institute',
      region: 'Asia',
      city: 'Darjeeling, West Bengal, India',
      lat: 27.0581,
      lng: 88.2547,
      founded: 1954,
      elevationFocus: 'Sikkim & Garhwal Himalaya',
      programs: ['Basic Mountaineering Course', 'Advance Snow & Ice Craft', 'Search & Rescue'],
      description:
        'Historic training institute co-founded with Tenzing Norgay, offering structured 28-day glacier and high-altitude expeditions on Kabru and Rathong.',
      website: 'https://hmidarjeeling.com',
      contact: 'courses@hmi-darjeeling.example',
    },
    {
      id: 'club-acc',
      name: 'Alpine Club of Canada',
      region: 'North America',
      city: 'Canmore, Alberta, Canada',
      lat: 51.0884,
      lng: -115.3479,
      founded: 1906,
      elevationFocus: 'Canadian Rockies & Columbia Icefield',
      programs: ['General Mountaineering Camp', 'Backcountry Hut Network', 'Avalanche AST-2'],
      description:
        "Canada's national mountaineering body maintaining the largest network of alpine huts in North America and running annual remote glacier camps.",
      website: 'https://www.alpineclubofcanada.ca',
      contact: 'office@acc-canmore.example',
    },
    {
      id: 'club-nzac',
      name: 'New Zealand Alpine Club',
      region: 'Oceania',
      city: 'Christchurch, New Zealand',
      lat: -43.5321,
      lng: 172.6362,
      founded: 1891,
      elevationFocus: 'Aoraki / Mount Cook & Southern Alps',
      programs: ['Tasman Glacier Skills', 'Aoraki Ridge Traverse', 'Youth Alpine Leadership'],
      description:
        'Supports Southern Alps climbing communities with alpine huts, technical safety publications, and high-grade glacier instruction.',
      website: 'https://alpineclub.org.nz',
      contact: 'members@nzac.example',
    },
    {
      id: 'club-cab',
      name: 'Club Andino Bariloche',
      region: 'South America',
      city: 'San Carlos de Bariloche, Argentina',
      lat: -41.1335,
      lng: -71.3103,
      founded: 1931,
      elevationFocus: 'Andes & Patagonian Ice Field',
      programs: ['Tronador Glacier Camp', 'Frey Granite School', 'Patagonian Weather Prep'],
      description:
        'Premier Patagonian climbing club organizing Andean refuges, search-and-rescue brigades, and southern hemisphere ice-cap training.',
      website: 'https://www.clubandino.org',
      contact: 'refugios@cab-andes.example',
    },
  ],

  successStories: [
    {
      id: 'story-rainier',
      club: 'Alpine Ascents International',
      campTitle: 'Mount Rainier 6-Day Crevasse & Summit Camp',
      location: 'Cascade Range, WA · 4,392 m',
      date: 'July 2025',
      completionRate: '100% Team Safety · 11/12 Summited',
      image: 'public/pictures/glacier-team.jpg',
      summary:
        'Twelve intermediate climbers completed three days of crevasse Z-pulley drills on the Emmons Glacier before executing a disciplined midnight alpine start via Disappointment Cleaver.',
      quote:
        'Practicing live team arrest and Z-pulley haul drills before summit night gave every rope team complete confidence on the upper glacier.',
      climber: 'Maya Lin, Expedition Graduate',
    },
    {
      id: 'story-montblanc',
      club: 'Compagnie des Guides de Chamonix',
      campTitle: 'Chamonix–Zermatt High-Altitude Traverse',
      location: 'Pennine Alps · 3,890 m High Col',
      date: 'August 2025',
      completionRate: '14 Days · 180 km Alpine Route',
      image: 'public/pictures/high-camp.jpg',
      summary:
        'An eight-person international rope group linked five glacier passes between France and Switzerland, adapting seamlessly to an early autumn snowstorm via mountain refuges.',
      quote:
        'Our guides balanced strict early start windows with smart refuge pacing so the entire group reached Zermatt strong.',
      climber: 'Henrik Lindqvist, Alpine Club Member',
    },
    {
      id: 'story-darjeeling',
      club: 'Himalayan Mountaineering Institute',
      campTitle: 'Rathong Glacier Technical Ice Camp',
      location: 'Sikkim Himalaya · 5,250 m',
      date: 'October 2025',
      completionRate: '28-Day Curriculum · 42 Graduates',
      image: 'public/pictures/alpine-style.jpg',
      summary:
        'Students progressed from fixed-rope ascenders and snow anchors at Base Camp (4,400 m) to steep front-point ice pitches and high-altitude bivouac management.',
      quote:
        'Living at 4,400 m for two weeks taught us real acclimatization discipline, teamwork, and respect for Himalayan weather.',
      climber: 'Arjun Mehta, Basic Course Valedictorian',
    },
  ],

  gallery: [
    {
      id: 'media-01',
      type: 'photo',
      title: 'Golden Hour Ridge Reconnaissance',
      category: 'Expedition Photo',
      elevation: '5,420 m · Khumbu',
      src: 'public/pictures/hero.jpg',
      caption: 'Route scouting across glaciated Himalayan valleys prior to the summit push window.',
    },
    {
      id: 'media-02',
      type: 'photo',
      title: 'Dual-Axe Mixed Ridge Ascent',
      category: 'Technical Climb',
      elevation: '3,980 m · Mont Blanc',
      src: 'public/pictures/alpine-style.jpg',
      caption: 'Front-point placement and dual technical tools on steep névé snow and granite.',
    },
    {
      id: 'media-03',
      type: 'photo',
      title: 'Twilight Geodesic High Camp',
      category: 'High Camp',
      elevation: '5,800 m · Col Camp',
      src: 'public/pictures/high-camp.jpg',
      caption: 'Four-season double-wall tents anchored into consolidated ridge snow before a 01:00 alpine start.',
    },
    {
      id: 'media-04',
      type: 'photo',
      title: 'Roped Glacier Plateau Crossing',
      category: 'Glacier Travel',
      elevation: '3,650 m · Bernese Alps',
      src: 'public/pictures/glacier-team.jpg',
      caption: 'Four-climber rope team maintaining tension and probe awareness across hidden crevasse zones.',
    },
    {
      id: 'media-05',
      type: 'photo',
      title: 'Heritage & Modern Protection Kit',
      category: 'Equipment',
      elevation: 'Field Reference',
      src: 'public/pictures/gear.jpg',
      caption: 'Forged axe geometry, dry-treated dynamic rope, barometric altimeter, and lightweight racks.',
    },
    {
      id: 'media-06',
      type: 'photo',
      title: 'Exposed Granite Arête Lead',
      category: 'Rock & Ridge',
      elevation: '3,410 m · Aiguilles',
      src: 'public/pictures/ridge.jpg',
      caption: 'Simul-climbing clean granite crest above morning valley cloud inversions.',
    },
    {
      id: 'media-07',
      type: 'video',
      title: 'Ice Axe Self-Arrest Mechanics',
      category: 'Training Briefing',
      elevation: '02:15 Interactive Simulation',
      src: 'public/pictures/alpine-style.jpg',
      simMode: 'self-arrest',
      caption:
        'Step-by-step animated field briefing showing body rotation, pick placement, and crampon elevation during a slope slip.',
    },
    {
      id: 'media-08',
      type: 'video',
      title: '3:1 Z-Pulley Crevasse Rescue System',
      category: 'Rescue Briefing',
      elevation: '03:00 Interactive Simulation',
      src: 'public/pictures/glacier-team.jpg',
      simMode: 'z-pulley',
      caption:
        'Animated force-vector diagram demonstrating anchor load transfer, ratchet Prusik lock, and haul leverage.',
    },
    {
      id: 'media-09',
      type: 'video',
      title: 'Acclimatization & Altitude Zone Profile',
      category: 'Physiology Briefing',
      elevation: '02:40 Interactive Simulation',
      src: 'public/pictures/high-camp.jpg',
      simMode: 'altitude-curve',
      caption:
        "Visual guide to 'climb high, sleep low' rotation profiles from Base Camp (4,200 m) to the Death Zone (8,000 m+).",
    },
  ],

  developments: [
    {
      id: 'dev-01',
      date: '2026 · Telemetry',
      title: 'Two-Way Satellite SOS & Micro-Weather Routing',
      summary:
        'Compact LEO satellite messengers and barometric wearables now deliver gridded high-altitude wind-shear forecasts directly to teams on remote ridges without cellular coverage.',
      impact: '42% faster storm-window retreat decisions on multi-day routes',
    },
    {
      id: 'dev-02',
      date: '2026 · Materials',
      title: 'Dyneema Composite Single-Skin Alpine Shelters',
      summary:
        'Next-generation laminates reduce 2-person 4-season storm shelter weight under 1.1 kg while resisting UV degradation and ice-crystal abrasion at 6,000+ meters.',
      impact: 'Sub-1.1 kg storm protection for lightweight alpine pushes',
    },
    {
      id: 'dev-03',
      date: '2025 · Safety Science',
      title: 'Automated LiDAR & AI Avalanche Snowpack Modeling',
      summary:
        'Mountain forecasting centers combine satellite synthetic-aperture radar with automated weather stations to map weak hoar layers across remote glacier basins.',
      impact: 'Real-time slope stability bulletins across 14 mountain ranges',
    },
    {
      id: 'dev-04',
      date: '2025 · Sustainability',
      title: 'Clean-Mountain Bio-Waste & Fixed-Line Recovery',
      summary:
        'National expedition permits increasingly mandate GPS-tagged waste carry-out and seasonal cleanups of abandoned oxygen cylinders and frayed ropes above Camp II.',
      impact: 'Over 14 tons of high-altitude expedition waste recovered annually',
    },
  ],

  guidelines: [
    {
      num: '01',
      title: 'Acclimatize Gradually',
      detail:
        'Above 3,000 m, limit sleeping altitude gain to 300–500 m per night and schedule a rest day every 1,000 m. Never ascend with worsening headache or ataxia.',
    },
    {
      num: '02',
      title: 'Start Early & Respect Turnaround Times',
      detail:
        'Initiate glacier and summit pushes before dawn while snow bridges are frozen. Enforce a hard turnaround hour regardless of proximity to the summit.',
    },
    {
      num: '03',
      title: 'Verify Redundant Anchors & Rope Checks',
      detail:
        'Perform partner figure-eight knot, harness buckle, and locking carabiner checks before stepping onto exposed terrain or glacier ice.',
    },
    {
      num: '04',
      title: 'Carry Mandatory Avalanche & Rescue Kit',
      detail:
        'On snow-covered routes, every team member must carry a 3-antenna avalanche transceiver, collapsible metal shovel, aluminum probe, and crevasse rescue kit.',
    },
    {
      num: '05',
      title: 'File Float Plans & Leave No Trace',
      detail:
        'Register route itineraries with local park rangers or base dispatch, pack out all waste and spent fuel canisters, and respect fragile alpine tundra.',
    },
    {
      num: '06',
      title: 'Train Before Attempting Technical Peaks',
      detail:
        'Master ice-axe self-arrest, crampon footwork, and multi-pitch belaying with certified guides before venturing into glaciated or unpatrolled ranges.',
    },
  ],
};
