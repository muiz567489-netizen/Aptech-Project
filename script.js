/* ==========================================================================
   ALPINE ASCENTS — BEGINNER-FRIENDLY JAVASCRIPT (script.js)
   Pure Vanilla JavaScript (no Vite, no npm imports, works directly via file://).
   Bootstrap 5 JS is loaded via CDN in index.html; website data comes from data.js.
   ========================================================================== */

/* Optional Google Maps API key: paste your browser key below to enable live map tiles */
const GOOGLE_MAPS_API_KEY = '';

/* --------------------------------------------------------------------------
   GLOBAL DATA VARIABLES (Filled from window.ALPINE_ASCENTS_DATA in data.js)
   -------------------------------------------------------------------------- */
let knowledgeTopics = [];
let activeTopicId = 'history';

let allRecords = [];
let selectedRecordCategory = 'All';
let recordSearchText = '';

let allClubs = [];
let campStories = [];
let selectedClubId = null;
let selectedRegion = 'All';
let userCoords = null;

let galleryItems = [];
let selectedMediaType = 'all';

let latestDevelopments = [];
let safetyGuidelines = [];

let tickerLocationText = 'Location: Detecting timezone...';
let popupModal = null;
let videoAnimationId = null;
let knowledgeFadeTimer = null;
let galleryFadeTimer = null;

/* Google Map variables */
let googleMap = null;
let mapInfoWindow = null;
let AdvancedMarkerClass = null;
let PinElementClass = null;
let clubMarkers = new Map();
let userPinMarker = null;

/* --------------------------------------------------------------------------
   1. VISITOR COUNTER (Top-right corner beside crest logo)
   -------------------------------------------------------------------------- */
function setupVisitorCounter() {
  const countEl = document.getElementById('visitor-count');
  if (!countEl) return;

  let count = 14287;
  try {
    const saved = Number(localStorage.getItem('alpine_ascents_visitor_count'));
    count = Number.isFinite(saved) && saved >= 14280 ? saved : 14286;

    /* Increase count once per browser tab session */
    if (!sessionStorage.getItem('alpine_ascents_counted_session')) {
      count += 1;
      localStorage.setItem('alpine_ascents_visitor_count', String(count));
      sessionStorage.setItem('alpine_ascents_counted_session', '1');
    }
  } catch {
    /* Fallback safely if browser blocks storage under file:// */
  }

  countEl.textContent = count.toLocaleString('en-US');
}

/* --------------------------------------------------------------------------
   2. TOP MENU INTERACTIONS (Hover + Active color after click + Smooth fade)
   -------------------------------------------------------------------------- */
function setupNavigation() {
  const navLinks = document.querySelectorAll('.aa-nav-link');
  const topicLinks = document.querySelectorAll('[data-topic]');
  const mobileMenu = document.getElementById('mainNavbar');

  function highlightNavLink(navName) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-nav') === navName;
      link.classList.toggle('is-active', isMatch);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const navName = link.getAttribute('data-nav');
      if (navName) highlightNavLink(navName);

      if (
        mobileMenu &&
        mobileMenu.classList.contains('show') &&
        !link.classList.contains('dropdown-toggle') &&
        window.bootstrap
      ) {
        window.bootstrap.Collapse.getOrCreateInstance(mobileMenu).hide();
      }
    });
  });

  topicLinks.forEach((item) => {
    item.addEventListener('click', (event) => {
      const topicId = item.getAttribute('data-topic');
      if (!topicId) return;

      event.preventDefault();
      highlightNavLink('knowledge');
      changeKnowledgeTopic(topicId);
      document.getElementById('knowledge')?.scrollIntoView({ behavior: 'smooth' });

      if (mobileMenu && mobileMenu.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(mobileMenu).hide();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. MOUNTAINEERING KNOWLEDGE HUB (History, Types, Techniques, Shelter, Hazards)
   -------------------------------------------------------------------------- */
function showKnowledgeTabs() {
  const tabBox = document.getElementById('knowledge-tabs');
  if (!tabBox) return;
  tabBox.replaceChildren();

  knowledgeTopics.forEach((topic) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = topic.id === activeTopicId ? 'aa-tab-btn is-active' : 'aa-tab-btn';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(topic.id === activeTopicId));
    button.textContent = topic.label;
    button.addEventListener('click', () => changeKnowledgeTopic(topic.id));
    tabBox.appendChild(button);
  });
}

function syncSelectedTopicLinks() {
  document.querySelectorAll('[data-topic]').forEach((item) => {
    item.classList.toggle('is-selected', item.getAttribute('data-topic') === activeTopicId);
  });
}

function changeKnowledgeTopic(topicId) {
  const titleBox = document.getElementById('knowledge-title');
  if (activeTopicId === topicId && titleBox && titleBox.textContent) return;

  activeTopicId = topicId;
  showKnowledgeTabs();
  syncSelectedTopicLinks();

  const stage = document.getElementById('knowledge-stage');
  if (!stage) return;

  if (knowledgeFadeTimer) window.clearTimeout(knowledgeFadeTimer);

  /* Fade out, swap content, and fade back in */
  stage.classList.add('is-fading');
  knowledgeFadeTimer = window.setTimeout(() => {
    knowledgeFadeTimer = null;
    showKnowledgeDetails();
    stage.classList.remove('is-fading');
  }, 150);
}

function showKnowledgeDetails() {
  const topic = knowledgeTopics.find((t) => t.id === activeTopicId) || knowledgeTopics[0];
  if (!topic) return;

  const img = document.getElementById('knowledge-img');
  const eyebrow = document.getElementById('knowledge-eyebrow');
  const imgCaption = document.getElementById('knowledge-img-caption');
  const title = document.getElementById('knowledge-title');
  const summary = document.getElementById('knowledge-summary');
  const highlights = document.getElementById('knowledge-highlights');

  if (img) {
    img.src = topic.image;
    img.alt = topic.imageAlt;
  }
  if (eyebrow) eyebrow.textContent = topic.eyebrow;
  if (imgCaption) imgCaption.textContent = topic.imageCaption;
  if (title) title.textContent = topic.title;
  if (summary) summary.textContent = topic.summary;

  if (highlights) {
    highlights.replaceChildren();
    topic.highlights.forEach((item) => {
      const col = document.createElement('div');
      col.className = 'col-sm-6';

      const card = document.createElement('div');
      card.className = 'aa-highlight-item';

      const period = document.createElement('div');
      period.className = 'aa-highlight-period mb-1';
      period.textContent = item.period;

      const heading = document.createElement('h4');
      heading.className = 'h6 fw-bold mb-1';
      heading.textContent = item.heading;

      const text = document.createElement('p');
      text.className = 'small text-secondary mb-0';
      text.textContent = item.detail;

      card.append(period, heading, text);
      col.appendChild(card);
      highlights.appendChild(col);
    });
  }
}

/* --------------------------------------------------------------------------
   4. WORLD MOUNTAINEERING RECORDS TABLE & SEARCH
   -------------------------------------------------------------------------- */
function showRecords() {
  const tbody = document.getElementById('records-tbody');
  const emptyBox = document.getElementById('records-empty');
  if (!tbody || !emptyBox) return;

  const query = recordSearchText.trim().toLowerCase();
  const matches = allRecords.filter((rec) => {
    const rightCategory = selectedRecordCategory === 'All' || rec.category === selectedRecordCategory;
    const rightSearch =
      !query ||
      rec.recordTitle.toLowerCase().includes(query) ||
      rec.peak.toLowerCase().includes(query) ||
      rec.holder.toLowerCase().includes(query) ||
      rec.notes.toLowerCase().includes(query);
    return rightCategory && rightSearch;
  });

  tbody.replaceChildren();
  if (matches.length === 0) {
    emptyBox.classList.remove('d-none');
    return;
  }
  emptyBox.classList.add('d-none');

  matches.forEach((rec) => {
    const row = document.createElement('tr');

    const titleCell = document.createElement('td');
    const titleMain = document.createElement('div');
    titleMain.className = 'fw-semibold text-white';
    titleMain.textContent = rec.recordTitle;
    const titleSub = document.createElement('div');
    titleSub.className = 'small aa-record-note';
    titleSub.textContent = `${rec.category} · ${rec.notes}`;
    titleCell.append(titleMain, titleSub);

    const peakCell = document.createElement('td');
    peakCell.textContent = rec.peak;

    const holderCell = document.createElement('td');
    holderCell.textContent = rec.holder;

    const metricCell = document.createElement('td');
    metricCell.className = 'aa-mono-metric tabular-nums text-nowrap';
    metricCell.textContent = rec.metric;

    const yearCell = document.createElement('td');
    yearCell.className = 'tabular-nums aa-record-year text-nowrap';
    yearCell.textContent = rec.year;

    row.append(titleCell, peakCell, holderCell, metricCell, yearCell);
    tbody.appendChild(row);
  });
}

function setupRecordsControls() {
  const filterButtons = document.querySelectorAll('#record-filters [data-record-cat]');
  const searchBox = document.getElementById('record-search');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedRecordCategory = btn.getAttribute('data-record-cat') || 'All';
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      showRecords();
    });
  });

  searchBox?.addEventListener('input', (event) => {
    recordSearchText = event.target.value;
    showRecords();
  });
}

/* --------------------------------------------------------------------------
   5. GOOGLE MAPS & GLOBAL CLIMBING CLUBS + GEOLOCATION
   -------------------------------------------------------------------------- */
/* Helper: Calculate distance in km between two latitude/longitude points */
function getDistanceKm(lat1, lng1, lat2, lng2) {
  const toRadians = (deg) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
}

function setupMapsQuotaHandler() {
  const banner = document.getElementById('gmp-quota-banner');
  const closeBtn = document.getElementById('dismiss-quota-banner');

  window.gm_authFailure = () => {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  };

  const originalError = console.error;
  console.error = (...args) => {
    originalError.apply(console, args);
    const text = args.map((item) => String(item)).join(' ');
    if (text.includes('OverQuotaMapError') || text.includes('QuotaExceededError')) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  };

  window.addEventListener('gmp-quota-exceeded', () => banner?.classList.remove('d-none'));
  closeBtn?.addEventListener('click', () => banner?.classList.add('d-none'));
}

function showMapMessage(message, headingText = 'Interactive Map Ready') {
  const box = document.getElementById('map-fallback-overlay');
  const heading = box?.querySelector('h3');
  const text = document.getElementById('map-fallback-msg');
  if (box && text) {
    if (heading) heading.textContent = headingText;
    text.textContent = message;
    box.classList.remove('d-none');
  }
}

function loadGoogleMapsApi(apiKey) {
  return new Promise((resolve, reject) => {
    if (window.google && window.google.maps && window.google.maps.importLibrary) {
      resolve();
      return;
    }

    const callbackName = '__aaInitGoogleMaps';
    window[callbackName] = () => {
      delete window[callbackName];
      resolve();
    };

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&v=weekly&libraries=maps,marker&loading=async&callback=${callbackName}`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      delete window[callbackName];
      reject(new Error('Unable to load Google Maps script.'));
    };
    document.head.appendChild(script);
  });
}

function createInfoPopupContent(club) {
  const box = document.createElement('div');
  box.style.maxWidth = '260px';
  box.style.fontFamily = "'Plus Jakarta Sans', system-ui, sans-serif";

  const city = document.createElement('div');
  city.style.fontSize = '12px';
  city.style.fontWeight = '600';
  city.style.color = '#1d4ed8';
  city.textContent = `${club.city} · Est. ${club.founded}`;

  const desc = document.createElement('p');
  desc.style.fontSize = '13px';
  desc.style.color = '#334155';
  desc.style.margin = '6px 0 8px';
  desc.textContent = club.description;

  const focus = document.createElement('div');
  focus.style.fontSize = '12px';
  focus.style.color = '#0f172a';
  focus.style.fontWeight = '600';
  focus.textContent = `Routes: ${club.elevationFocus}`;

  box.append(city, desc, focus);
  return box;
}

async function startGoogleMap(clubs) {
  const mapContainer = document.getElementById('clubs-map');
  if (!mapContainer) return;

  if (!GOOGLE_MAPS_API_KEY) {
    showMapMessage(
      'Select any climbing club on the left to view coordinates and expedition programs. Add a Google Maps API key in script.js to enable live interactive map tiles.'
    );
    return;
  }

  try {
    await loadGoogleMapsApi(GOOGLE_MAPS_API_KEY);

    const [{ Map, InfoWindow }, { AdvancedMarkerElement, PinElement }] = await Promise.all([
      window.google.maps.importLibrary('maps'),
      window.google.maps.importLibrary('marker'),
    ]);

    AdvancedMarkerClass = AdvancedMarkerElement;
    PinElementClass = PinElement;

    googleMap = new Map(mapContainer, {
      center: { lat: 28.0, lng: 12.0 },
      zoom: 2,
      mapId: 'DEMO_MAP_ID',
      gestureHandling: 'cooperative',
      mapTypeControl: true,
      streetViewControl: false,
    });

    mapInfoWindow = new InfoWindow({ maxWidth: 300 });
    document.getElementById('map-fallback-overlay')?.classList.add('d-none');
    drawClubMarkers(clubs);
  } catch (error) {
    const errorMsg = String(error?.message || error);
    if (errorMsg.includes('429') || errorMsg.includes('RESOURCE_EXHAUSTED') || errorMsg.includes('OVER_QUERY_LIMIT')) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
    showMapMessage('Unable to load live map tiles right now. You can still browse all certified organizations on the left.');
  }
}

function drawClubMarkers(clubs) {
  if (!googleMap || !AdvancedMarkerClass || !PinElementClass) return;

  clubMarkers.forEach((marker) => {
    marker.map = null;
  });
  clubMarkers.clear();

  clubs.forEach((club, index) => {
    const pin = new PinElementClass({
      background: '#0f172a',
      borderColor: '#ffffff',
      glyphColor: '#fbbf24',
      glyphText: String(index + 1),
    });

    const marker = new AdvancedMarkerClass({
      map: googleMap,
      position: { lat: club.lat, lng: club.lng },
      title: club.name,
      content: pin,
    });

    marker.addListener('click', () => {
      selectedClubId = club.id;
      showClubsList();
      focusClubPin(club);
    });

    clubMarkers.set(club.id, marker);
  });
}

function focusClubPin(club) {
  if (!googleMap || !mapInfoWindow) {
    showMapMessage(
      `${club.city} (${club.lat.toFixed(2)}°, ${club.lng.toFixed(2)}°) · Est. ${club.founded} · Routes: ${club.elevationFocus}. ${club.description}`,
      club.name
    );
    return;
  }
  const marker = clubMarkers.get(club.id);

  googleMap.panTo({ lat: club.lat, lng: club.lng });
  googleMap.setZoom(6);

  const header = document.createElement('strong');
  header.style.fontFamily = "'Plus Jakarta Sans', system-ui, sans-serif";
  header.style.fontSize = '14px';
  header.style.color = '#0f172a';
  header.textContent = club.name;

  mapInfoWindow.setHeaderContent(header);
  mapInfoWindow.setContent(createInfoPopupContent(club));

  if (marker) {
    mapInfoWindow.open({ map: googleMap, anchor: marker, shouldFocus: false });
  } else {
    mapInfoWindow.setPosition({ lat: club.lat, lng: club.lng });
    mapInfoWindow.open({ map: googleMap });
  }
}

function showUserPinOnMap(lat, lng) {
  if (!googleMap || !AdvancedMarkerClass || !PinElementClass) return;
  if (userPinMarker) userPinMarker.map = null;

  const pin = new PinElementClass({
    background: '#1d4ed8',
    borderColor: '#ffffff',
    glyphColor: '#ffffff',
    glyphText: '★',
  });

  userPinMarker = new AdvancedMarkerClass({
    map: googleMap,
    position: { lat, lng },
    title: 'Your Current Location',
    content: pin,
  });
}

function getFilteredClubs() {
  let list = allClubs.filter((c) => selectedRegion === 'All' || c.region === selectedRegion);

  if (userCoords) {
    list = list
      .map((c) => ({
        ...c,
        distanceKm: getDistanceKm(userCoords.lat, userCoords.lng, c.lat, c.lng),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }
  return list;
}

function showClubsList() {
  const listBox = document.getElementById('clubs-list');
  if (!listBox) return;

  const clubs = getFilteredClubs();
  listBox.replaceChildren();

  clubs.forEach((club, index) => {
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = selectedClubId === club.id ? 'aa-club-card is-selected' : 'aa-club-card';
    cardBtn.addEventListener('click', () => {
      selectedClubId = club.id;
      showClubsList();
      focusClubPin(club);
    });

    const topRow = document.createElement('div');
    topRow.className = 'd-flex justify-content-between align-items-start gap-2';

    const name = document.createElement('div');
    name.className = 'fw-bold text-dark small';
    const numSpan = document.createElement('span');
    numSpan.className = 'aa-club-index tabular-nums';
    numSpan.textContent = String(index + 1).padStart(2, '0');
    name.append(numSpan, document.createTextNode(club.name));

    const badgeText = document.createElement('span');
    badgeText.className = 'aa-mono-metric tabular-nums';
    badgeText.textContent =
      typeof club.distanceKm === 'number'
        ? `${Math.round(club.distanceKm).toLocaleString('en-US')} km`
        : `Est. ${club.founded}`;

    topRow.append(name, badgeText);

    const cityLine = document.createElement('div');
    cityLine.className = 'small text-secondary mt-1';
    cityLine.textContent = `${club.city} · ${club.elevationFocus}`;

    const programLine = document.createElement('div');
    programLine.className = 'small text-muted mt-1';
    programLine.textContent = club.programs.join(' · ');

    cardBtn.append(topRow, cityLine, programLine);
    listBox.appendChild(cardBtn);
  });
}

function setupClubsControls() {
  const regionDropdown = document.getElementById('club-region-filter');
  const locateBtn = document.getElementById('locate-nearest-btn');
  const resetBtn = document.getElementById('reset-map-btn');
  const feedbackBox = document.getElementById('geo-club-feedback');

  regionDropdown?.addEventListener('change', (event) => {
    selectedRegion = event.target.value;
    const filtered = getFilteredClubs();
    showClubsList();
    drawClubMarkers(filtered);
  });

  resetBtn?.addEventListener('click', () => {
    selectedClubId = null;
    selectedRegion = 'All';
    if (regionDropdown) regionDropdown.value = 'All';
    const currentClubs = getFilteredClubs();
    showClubsList();
    drawClubMarkers(currentClubs);
    if (googleMap) {
      if (mapInfoWindow) mapInfoWindow.close();
      googleMap.panTo({ lat: 28.0, lng: 12.0 });
      googleMap.setZoom(2);
    } else {
      showMapMessage(
        'Select any climbing club on the left to view coordinates and expedition programs. Add a Google Maps API key in script.js to enable live interactive map tiles.'
      );
    }
    feedbackBox?.classList.add('d-none');
  });

  locateBtn?.addEventListener('click', () => {
    if (!navigator.geolocation) {
      if (feedbackBox) {
        feedbackBox.textContent = 'HTML5 Geolocation is not supported by your browser.';
        feedbackBox.classList.remove('d-none');
      }
      return;
    }

    locateBtn.disabled = true;
    locateBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Locating...';

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        locateBtn.disabled = false;
        locateBtn.innerHTML = '<i class="bi bi-crosshair me-2"></i>Locate Me & Nearest Club';

        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        userCoords = { lat, lng };
        tickerLocationText = `GPS: ${lat.toFixed(3)}°, ${lng.toFixed(3)}°`;
        refreshTickerText();

        showUserPinOnMap(lat, lng);
        const sorted = getFilteredClubs();
        drawClubMarkers(sorted);
        if (sorted.length > 0) {
          const nearest = sorted[0];
          selectedClubId = nearest.id;
          showClubsList();
          focusClubPin(nearest);
          if (feedbackBox) {
            feedbackBox.textContent = `Your position (${lat.toFixed(2)}°, ${lng.toFixed(2)}°) detected. Nearest certified organization: ${nearest.name} (${Math.round(nearest.distanceKm).toLocaleString('en-US')} km away).`;
            feedbackBox.classList.remove('d-none');
          }
        }
      },
      () => {
        locateBtn.disabled = false;
        locateBtn.innerHTML = '<i class="bi bi-crosshair me-2"></i>Locate Me & Nearest Club';
        if (feedbackBox) {
          feedbackBox.textContent = 'Location access was declined or unavailable. Select any organization below to view it on the map.';
          feedbackBox.classList.remove('d-none');
        }
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  });
}

/* --------------------------------------------------------------------------
   6. CAMP SUCCESS STORIES
   -------------------------------------------------------------------------- */
function showSuccessStories() {
  const grid = document.getElementById('success-stories-grid');
  if (!grid) return;
  grid.replaceChildren();

  campStories.forEach((story) => {
    const col = document.createElement('div');
    col.className = 'col-md-4';

    const card = document.createElement('article');
    card.className = 'aa-story-card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'aa-story-img-wrap';

    const img = document.createElement('img');
    img.src = story.image;
    img.alt = story.campTitle;
    img.className = 'aa-story-img';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    imgWrap.appendChild(img);

    const body = document.createElement('div');
    body.className = 'p-3 d-flex flex-column justify-content-between flex-grow-1';

    const top = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'aa-caption-meta text-primary mb-1';
    meta.textContent = `${story.club} · ${story.date}`;

    const title = document.createElement('h4');
    title.className = 'h6 fw-bold mb-2';
    title.textContent = story.campTitle;

    const summary = document.createElement('p');
    summary.className = 'small text-secondary mb-3';
    summary.textContent = story.summary;

    top.append(meta, title, summary);

    const bottom = document.createElement('div');
    bottom.className = 'd-flex align-items-center justify-content-between pt-2 aa-hairline-top';

    const outcome = document.createElement('span');
    outcome.className = 'small fw-semibold text-dark';
    outcome.textContent = story.completionRate;

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'aa-circle-arrow border-0';
    openBtn.setAttribute('aria-label', `Read full report for ${story.campTitle}`);
    openBtn.innerHTML = '<i class="bi bi-arrow-up-right"></i>';
    openBtn.addEventListener('click', () => openStoryPopup(story));

    bottom.append(outcome, openBtn);
    body.append(top, bottom);
    card.append(imgWrap, body);
    col.appendChild(card);
    grid.appendChild(col);
  });
}

function openStoryPopup(story) {
  if (!popupModal) return;
  stopBriefingAnimation();

  document.getElementById('aaModalKicker').textContent = `${story.club} · ${story.location}`;
  document.getElementById('aaModalTitle').textContent = story.campTitle;

  const body = document.getElementById('aaModalBody');
  body.replaceChildren();

  const img = document.createElement('img');
  img.src = story.image;
  img.alt = story.campTitle;
  img.className = 'img-fluid rounded-3 mb-3 w-100';
  img.style.maxHeight = '320px';
  img.style.objectFit = 'cover';

  const stats = document.createElement('div');
  stats.className = 'small fw-semibold text-primary mb-2';
  stats.textContent = `${story.date} · ${story.completionRate}`;

  const summary = document.createElement('p');
  summary.className = 'text-secondary mb-3';
  summary.textContent = story.summary;

  const quoteBox = document.createElement('div');
  quoteBox.className = 'p-3 rounded-3 bg-light border';
  const quoteText = document.createElement('p');
  quoteText.className = 'mb-1 fst-italic text-dark';
  quoteText.textContent = `"${story.quote}"`;
  const quoteAuthor = document.createElement('div');
  quoteAuthor.className = 'small text-muted fw-semibold';
  quoteAuthor.textContent = `— ${story.climber}`;
  quoteBox.append(quoteText, quoteAuthor);

  body.append(img, stats, summary, quoteBox);
  popupModal.show();
}

/* --------------------------------------------------------------------------
   7. GALLERY & INTERACTIVE VIDEO BRIEFING PLAYER
   -------------------------------------------------------------------------- */
function showGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const filtered = galleryItems.filter(
    (item) => selectedMediaType === 'all' || item.type === selectedMediaType
  );

  grid.replaceChildren();
  filtered.forEach((item) => {
    const col = document.createElement('div');
    col.className = 'col-sm-6 col-lg-4';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'aa-gallery-card';
    btn.addEventListener('click', () => openMediaPopup(item));

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';

    const overlay = document.createElement('div');
    overlay.className = 'aa-gallery-overlay';

    const icon = document.createElement('span');
    icon.className = 'aa-play-icon';
    icon.innerHTML =
      item.type === 'video'
        ? '<i class="bi bi-play-fill"></i>'
        : '<i class="bi bi-arrows-angle-expand"></i>';

    const textWrap = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'small fw-semibold text-warning';
    meta.textContent = `${item.category} · ${item.elevation}`;

    const title = document.createElement('div');
    title.className = 'fw-bold fs-6 mt-1';
    title.textContent = item.title;

    textWrap.append(meta, title);
    overlay.append(icon, textWrap);
    btn.append(img, overlay);
    col.appendChild(btn);
    grid.appendChild(col);
  });
  attachTiltEffects();
}

function setupGalleryFilters() {
  const filterButtons = document.querySelectorAll('#gallery-filters [data-media-type]');
  const grid = document.getElementById('gallery-grid');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextType = btn.getAttribute('data-media-type') || 'all';
      if (selectedMediaType === nextType) return;
      selectedMediaType = nextType;
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      if (galleryFadeTimer) window.clearTimeout(galleryFadeTimer);

      if (grid) {
        grid.classList.add('is-fading');
        galleryFadeTimer = window.setTimeout(() => {
          galleryFadeTimer = null;
          showGallery();
          grid.classList.remove('is-fading');
        }, 140);
      } else {
        showGallery();
      }
    });
  });
}

function stopBriefingAnimation() {
  if (videoAnimationId) {
    cancelAnimationFrame(videoAnimationId);
    videoAnimationId = null;
  }
}

function openMediaPopup(item) {
  if (!popupModal) return;
  stopBriefingAnimation();

  document.getElementById('aaModalKicker').textContent = `${item.category} · ${item.elevation}`;
  document.getElementById('aaModalTitle').textContent = item.title;

  const body = document.getElementById('aaModalBody');
  body.replaceChildren();

  if (item.type === 'photo') {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;
    img.className = 'img-fluid rounded-3 w-100 mb-3';
    img.style.maxHeight = '65vh';
    img.style.objectFit = 'contain';
    img.style.backgroundColor = '#0f172a';
    const caption = document.createElement('p');
    caption.className = 'text-secondary mb-0';
    caption.textContent = item.caption;
    body.append(img, caption);
  } else {
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 380;
    canvas.className = 'aa-sim-canvas mb-3';

    const controls = document.createElement('div');
    controls.className = 'd-flex align-items-center justify-content-between gap-3 mb-2';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn aa-btn-primary btn-sm';
    toggleBtn.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pause Briefing';

    const stageLabel = document.createElement('span');
    stageLabel.className = 'small fw-semibold text-primary tabular-nums';
    stageLabel.textContent = 'Running Simulation...';

    controls.append(toggleBtn, stageLabel);

    const desc = document.createElement('p');
    desc.className = 'small text-secondary mb-0';
    desc.textContent = item.caption;

    body.append(canvas, controls, desc);
    playBriefingAnimation(canvas, item.simMode, toggleBtn, stageLabel);
  }

  popupModal.show();
}

function playBriefingAnimation(canvas, mode, toggleBtn, stageLabel) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let isPlaying = true;
  let time = 0;

  toggleBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    toggleBtn.innerHTML = isPlaying
      ? '<i class="bi bi-pause-fill me-1"></i>Pause Briefing'
      : '<i class="bi bi-play-fill me-1"></i>Resume Briefing';
  });

  function drawFrame() {
    if (isPlaying) time += 0.015;
    const progress = (time % 6) / 6;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 40; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 40; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    if (mode === 'self-arrest') {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(60, 70);
      ctx.lineTo(700, 320);
      ctx.lineTo(60, 320);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(60, 70);
      ctx.lineTo(700, 320);
      ctx.stroke();

      const slide = Math.min(progress * 1.4, 1);
      const ease = 1 - (1 - slide) ** 2;
      const cx = 150 + ease * 360;
      const cy = 105 + ease * 140;

      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(cx, cy - 10, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx - 28, cy - 22);
      ctx.stroke();

      stageLabel.textContent =
        progress < 0.35
          ? 'Phase 1/3: Slip detected — roll chest onto snow'
          : progress < 0.7
          ? 'Phase 2/3: Drive axe pick below shoulder, lift crampons'
          : 'Phase 3/3: Friction arrest complete';
    } else if (mode === 'z-pulley') {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(60, 120, 400, 220);
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(60, 120);
      ctx.lineTo(460, 120);
      ctx.lineTo(460, 340);
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(110, 108, 18, 12);

      const liftY = 300 - progress * 145;
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(540, liftY, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(540, liftY - 14);
      ctx.lineTo(460, 114);
      ctx.lineTo(120, 114);
      ctx.lineTo(310, 96);
      ctx.lineTo(120, 82);
      ctx.stroke();

      stageLabel.textContent =
        progress < 0.35
          ? 'Step 1/3: Snow fluke anchor & ratchet Prusik locked'
          : progress < 0.7
          ? 'Step 2/3: 3:1 Z-pulley mechanical advantage haul'
          : 'Step 3/3: Climber clears crevasse lip safely';
    } else {
      const points = [
        [90, 290, 'Base 4,200m'],
        [200, 210, 'Camp I 5,100m'],
        [310, 260, 'Sleep Low'],
        [430, 160, 'Camp II 6,100m'],
        [540, 215, 'Rest Rotation'],
        [670, 85, 'Summit Push'],
      ];

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      const segIdx = Math.min(Math.floor(progress * (points.length - 1)), points.length - 2);
      const localT = progress * (points.length - 1) - segIdx;
      const [x1, y1] = points[segIdx];
      const [x2, y2] = points[segIdx + 1];

      points.forEach(([x, y, label]) => {
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '12px "JetBrains Mono", monospace';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(label, x - 34, y - 12);
      });

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(x1 + (x2 - x1) * localT, y1 + (y2 - y1) * localT, 9, 0, Math.PI * 2);
      ctx.fill();

      stageLabel.textContent = `Acclimatization Rotation: ${points[segIdx + 1][2]}`;
    }

    videoAnimationId = requestAnimationFrame(drawFrame);
  }

  drawFrame();
}

/* --------------------------------------------------------------------------
   8. LATEST DEVELOPMENTS, GENERAL GUIDELINES, CHECKLIST & FORM
   -------------------------------------------------------------------------- */
function showDevelopments() {
  const grid = document.getElementById('developments-grid');
  if (!grid) return;
  grid.replaceChildren();

  latestDevelopments.forEach((dev) => {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-3';

    const card = document.createElement('article');
    card.className = 'aa-dev-card';

    const top = document.createElement('div');
    const date = document.createElement('div');
    date.className = 'aa-highlight-period mb-2';
    date.textContent = dev.date;

    const title = document.createElement('h3');
    title.className = 'h6 fw-bold mb-2';
    title.textContent = dev.title;

    const summary = document.createElement('p');
    summary.className = 'small text-secondary mb-3';
    summary.textContent = dev.summary;

    top.append(date, title, summary);

    const impact = document.createElement('div');
    impact.className = 'small fw-semibold text-primary pt-2 aa-hairline-top';
    impact.textContent = dev.impact;

    card.append(top, impact);
    col.appendChild(card);
    grid.appendChild(col);
  });
}

function showGuidelines() {
  const list = document.getElementById('guidelines-list');
  if (!list) return;
  list.replaceChildren();

  safetyGuidelines.forEach((guide) => {
    const col = document.createElement('div');
    col.className = 'col-sm-6';

    const card = document.createElement('div');
    card.className = 'aa-guideline-card';

    const num = document.createElement('div');
    num.className = 'aa-guide-num mb-1';
    num.textContent = `${guide.num}.`;

    const title = document.createElement('h3');
    title.className = 'h6 fw-bold mb-1';
    title.textContent = guide.title;

    const text = document.createElement('p');
    text.className = 'small text-secondary mb-0';
    text.textContent = guide.detail;

    card.append(num, title, text);
    col.appendChild(card);
    list.appendChild(col);
  });
}

function setupChecklistAndForm() {
  const checkboxes = document.querySelectorAll('.aa-readiness-box');
  const progressWrap = document.getElementById('checklist-progressbar');
  const bar = document.getElementById('checklist-progress-bar');
  const label = document.getElementById('checklist-progress-label');

  function updateChecklistProgress() {
    const total = checkboxes.length;
    const done = Array.from(checkboxes).filter((box) => box.checked).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    if (bar) bar.style.width = `${percent}%`;
    if (progressWrap) progressWrap.setAttribute('aria-valuenow', String(percent));
    if (label) label.textContent = `${done} / ${total} Ready`;
  }

  checkboxes.forEach((box) => box.addEventListener('change', updateChecklistProgress));

  const form = document.getElementById('inquiry-form');
  const nameInput = document.getElementById('climberName');
  const emailInput = document.getElementById('climberEmail');
  const focusInput = document.getElementById('climberFocus');
  const feedback = document.getElementById('inquiry-feedback');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  [nameInput, emailInput, focusInput].forEach((field) => {
    field?.addEventListener('input', () => field.classList.remove('is-invalid'));
    field?.addEventListener('change', () => field.classList.remove('is-invalid'));
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameInput?.value.trim() || '';
    const email = emailInput?.value.trim() || '';
    const focus = focusInput?.value || '';

    const invalidName = !name;
    const invalidEmail = !emailPattern.test(email);
    const invalidFocus = !focus;

    nameInput?.classList.toggle('is-invalid', invalidName);
    emailInput?.classList.toggle('is-invalid', invalidEmail);
    focusInput?.classList.toggle('is-invalid', invalidFocus);

    if (invalidName || invalidEmail || invalidFocus) {
      if (feedback) {
        feedback.className = 'small mt-2 text-warning';
        feedback.textContent = 'Please complete your name, a valid email address, and a discipline.';
        feedback.classList.remove('d-none');
      }
      return;
    }

    if (feedback) {
      feedback.className = 'small mt-2 text-info';
      feedback.textContent = `Expedition briefing request received for ${name} (${focus}).`;
      feedback.classList.remove('d-none');
    }
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   9. CONTINUOUS SCROLLING BOTTOM TICKER (Date, Time & HTML5 Geolocation)
   -------------------------------------------------------------------------- */
function refreshTickerText() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const message = `ALPINE ASCENTS EXPEDITION FEED  ·  ${dateStr}  ·  ${timeStr}  ·  ${tickerLocationText}  ·  SAFETY FIRST: CHECK WEATHER & AVALANCHE BULLETINS BEFORE DEPARTURE`;

  const segA = document.getElementById('ticker-text-a');
  const segB = document.getElementById('ticker-text-b');
  if (segA) segA.textContent = message;
  if (segB) segB.textContent = message;
}

function detectTickerLocation(isManualClick = false) {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
  if (!navigator.geolocation) {
    tickerLocationText = `Region: ${timezone} (Geolocation unsupported)`;
    refreshTickerText();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      tickerLocationText = `GPS: ${pos.coords.latitude.toFixed(3)}°, ${pos.coords.longitude.toFixed(3)}° (${timezone})`;
      refreshTickerText();
      const sorted = getFilteredClubs();
      showClubsList();
      drawClubMarkers(sorted);
    },
    () => {
      tickerLocationText = isManualClick
        ? `Location: ${timezone} (GPS permission declined)`
        : `Region: ${timezone} (Click GPS to pinpoint coordinates)`;
      refreshTickerText();
    },
    { enableHighAccuracy: false, timeout: 6000 }
  );
}

function setupBottomTicker() {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
  tickerLocationText = `Region: ${timezone}`;
  refreshTickerText();
  window.setInterval(refreshTickerText, 1000);
  detectTickerLocation(false);

  document.getElementById('ticker-gps-btn')?.addEventListener('click', () => {
    tickerLocationText = 'GPS: Requesting HTML5 coordinates...';
    refreshTickerText();
    detectTickerLocation(true);
  });
}

/* --------------------------------------------------------------------------
   10. APPLE-STYLE ANIMATIONS (Scroll Progress, Parallax, Count-Up, Reveals & 3D Tilt)
   -------------------------------------------------------------------------- */
let scrollRevealObserver = null;

function setupHeroAnimationCleanup() {
  document.querySelectorAll('.aa-hero-anim, .aa-hero-card-anim.aa-tilt-card').forEach((el) => {
    el.addEventListener('animationend', (event) => {
      if (event.animationName === 'aa-apple-rise') {
        el.style.opacity = '1';
        el.classList.remove('aa-hero-anim', 'aa-hero-card-anim');
      }
    });
  });
}

function setupScrollProgressAndParallax() {
  const progressBar = document.getElementById('aa-scroll-progress');
  const heroImg = document.getElementById('aa-hero-parallax-img');
  let ticking = false;
  let lastParallaxTransform = '';

  function updateOnScroll() {
    ticking = false;
    const scrollTop = window.scrollY || window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    /* Update thin gradient progress bar at bottom of navbar */
    if (progressBar && maxScroll > 0) {
      const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    /* Gentle Apple-style vertical parallax on the hero mountain photo */
    if (heroImg) {
      const nextTransform =
        scrollTop <= 0
          ? ''
          : `translate3d(0, ${Math.round(Math.min(scrollTop, 850) * 0.14)}px, 0) scale(1.06)`;
      if (nextTransform !== lastParallaxTransform) {
        heroImg.style.transform = nextTransform;
        lastParallaxTransform = nextTransform;
      }
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  updateOnScroll();
}

function animateHeroCounts() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const counters = document.querySelectorAll('[data-count-to]');
  counters.forEach((el) => {
    const target = Number(el.getAttribute('data-count-to'));
    const suffix = el.getAttribute('data-count-suffix') || '';
    if (!Number.isFinite(target)) return;

    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      /* Apple-like easeOutExpo curve */
      const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
      const value = Math.round(target * eased);
      el.textContent = `${value.toLocaleString('en-US')}${suffix}`;
      if (elapsed < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
}

function registerRevealElements() {
  const targets = document.querySelectorAll(
    '.aa-section-title, .aa-panel-title, .aa-media-card, .aa-surface-panel, .aa-records-card, .aa-club-list-wrap, .aa-map-shell, .aa-story-card, .aa-gallery-card, .aa-dev-card, .aa-guideline-card, .aa-dark-form-card'
  );
  const groupCounts = new Map();

  targets.forEach((el) => {
    const groupKey = el.closest('.row, section') || document.body;
    const localIndex = groupCounts.get(groupKey) || 0;
    groupCounts.set(groupKey, localIndex + 1);

    if (!el.classList.contains('aa-reveal')) {
      el.classList.add('aa-reveal');
      el.style.setProperty('--stagger', String(localIndex % 4));
    }

    const rect = el.getBoundingClientRect();
    if (!scrollRevealObserver || rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible');
    } else {
      scrollRevealObserver.observe(el);
    }
  });
}

function setupScrollReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.aa-reveal').forEach((el) => el.classList.add('is-visible'));
    return;
  }

  scrollRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          scrollRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
  );

  registerRevealElements();
}

function attachTiltEffects() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const cards = document.querySelectorAll('.aa-tilt-card, .aa-story-card, .aa-gallery-card');
  cards.forEach((card) => {
    if (card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 6).toFixed(2);
      const rotateX = (-y * 6).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* --------------------------------------------------------------------------
   11. STARTUP — Read local data.js and initialize every section
   -------------------------------------------------------------------------- */
async function startWebsite() {
  const modalEl = document.getElementById('aaDetailModal');
  if (modalEl && window.bootstrap) {
    popupModal = new window.bootstrap.Modal(modalEl);
    modalEl.addEventListener('hidden.bs.modal', stopBriefingAnimation);
  }

  setupMapsQuotaHandler();
  setupVisitorCounter();
  setupNavigation();
  setupRecordsControls();
  setupClubsControls();
  setupGalleryFilters();
  setupChecklistAndForm();
  setupBottomTicker();

  setupHeroAnimationCleanup();
  setupScrollProgressAndParallax();
  animateHeroCounts();
  setupScrollReveals();
  attachTiltEffects();

  const data = window.ALPINE_ASCENTS_DATA || {};
  knowledgeTopics = data.topics || [];
  allRecords = data.records || [];
  allClubs = data.clubs || [];
  campStories = data.successStories || [];
  galleryItems = data.gallery || [];
  latestDevelopments = data.developments || [];
  safetyGuidelines = data.guidelines || [];

  showKnowledgeTabs();
  syncSelectedTopicLinks();
  showKnowledgeDetails();
  showRecords();
  showClubsList();
  showSuccessStories();
  showGallery();
  showDevelopments();
  showGuidelines();

  /* Attach scroll-reveal & 3D tilt animations to dynamically created cards */
  registerRevealElements();
  attachTiltEffects();

  await startGoogleMap(allClubs);
}

document.addEventListener('DOMContentLoaded', startWebsite);
