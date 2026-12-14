const PAGES=[
 ['dashboard','index.html','Dashboard','bi-grid'],
 ['monitoring','live-monitoring.html','Live Site Map','bi-geo-alt'],
 ['report','report-incident.html','Report Incident','bi-plus-circle'],
 ['classification','classification.html','Source Classification','bi-tags'],
 ['risk','risk-assessment.html','Risk & Priority','bi-speedometer2'],
 ['alerts','alert-centre.html','Alert Centre','bi-bell'],
 ['facilities','facilities.html','Facilities','bi-building'],
 ['history','incident-history.html','Incident History','bi-clock-history'],
 ['reports','reports.html','Reports','bi-file-earmark-bar-graph'],
 ['emergency','emergency-guide.html','Emergency Guide','bi-life-preserver'],
 ['settings','settings.html','Settings','bi-gear']
];
const seedFacilities=[
 {id:'F001',name:'North Plant',type:'Chemical',location:'Sector 12',status:'Active',units:3},
 {id:'F002',name:'West Refinery',type:'Petrochemical',location:'Industrial Zone B',status:'Active',units:5},
 {id:'F003',name:'South Storage',type:'Warehousing',location:'Sector 8',status:'Monitoring',units:2},
 {id:'F004',name:'East Workshop',type:'Manufacturing',location:'Sector 21',status:'Active',units:4}
];
const seedIncidents=[
 {id:'INC-2048',facility:'North Plant',location:'Reactor Bay 2',date:'2026-02-20',time:'14:32',category:'Industrial Fire',severity:'Critical',risk:78,status:'Active',reporter:'A. Singh',description:'High-temperature anomaly observed near reactor bay.'},
 {id:'INC-2047',facility:'West Refinery',location:'Tank Farm C',date:'2026-02-20',time:'12:18',category:'Gas Flare',severity:'High',risk:54,status:'Monitoring',reporter:'R. Kumar',description:'Visible thermal increase around flare stack.'},
 {id:'INC-2046',facility:'South Storage',location:'Warehouse 4',date:'2026-02-19',time:'09:45',category:'Industrial Fire',severity:'Moderate',risk:36,status:'Resolved',reporter:'M. Patel',description:'Localised overheating confirmed and isolated.'},
 {id:'INC-2045',facility:'East Workshop',location:'Assembly Line',date:'2026-02-18',time:'17:06',category:'Mining Activity',severity:'Low',risk:18,status:'Resolved',reporter:'S. Rao',description:'Thermal signature cleared after inspection.'}
];
const siteNameParts=['Aster','Summit','Bluepeak','Cedar','Pioneer','Meridian','Atlas','Evergreen','Cobalt','Redstone','Trident','Silverline'];
const siteTypes=['Food Processing','Chemical Works','Metal Fabrication','Packaging Plant','Energy Storage','Textile Manufacturing','Industrial Logistics','Machine Works','Polymer Processing','Electronics Assembly','Agri Processing','Cement Works'];
const industrialHubs=[
 {area:'Sanand GIDC',city:'Sanand, Gujarat',lat:22.99,lng:72.38},
 {area:'Taloja MIDC',city:'Navi Mumbai, Maharashtra',lat:19.08,lng:73.10},
 {area:'Peenya Industrial Area',city:'Bengaluru, Karnataka',lat:13.03,lng:77.52},
 {area:'Sriperumbudur SIPCOT',city:'Chennai, Tamil Nadu',lat:12.97,lng:79.94},
 {area:'Genome Valley',city:'Hyderabad, Telangana',lat:17.60,lng:78.56},
 {area:'Noida Phase II',city:'Noida, Uttar Pradesh',lat:28.53,lng:77.39},
 {area:'Manesar Industrial Area',city:'Gurugram, Haryana',lat:28.35,lng:76.94},
 {area:'Haldia Industrial Area',city:'Haldia, West Bengal',lat:22.05,lng:88.08},
 {area:'Adityapur Industrial Area',city:'Jamshedpur, Jharkhand',lat:22.78,lng:86.16},
 {area:'Bhilai Industrial Area',city:'Bhilai, Chhattisgarh',lat:21.20,lng:81.38},
 {area:'Pithampur Industrial Area',city:'Indore, Madhya Pradesh',lat:22.62,lng:75.68},
 {area:'Gajuwaka Industrial Area',city:'Visakhapatnam, Andhra Pradesh',lat:17.69,lng:83.21}
];
function randomBetween(min,max,decimals){const n=min+Math.random()*(max-min);return decimals===0?Math.round(n):Number(n.toFixed(decimals))}
function createMonitorSites(){
 const names=['Industrial Works','Manufacturing Unit','Process Plant','Materials Factory','Production Works','Engineering Plant'];
 return siteNameParts.map((prefix,index)=>{const temp=randomBetween(34,112,1),hub=industrialHubs[index%industrialHubs.length];return {
  id:'SITE-'+String(index+1).padStart(3,'0'),
  name:`${prefix} ${names[index%names.length]}`,
  type:siteTypes[index],
  area:hub.area,
  city:hub.city,
  lat:randomBetween(hub.lat-.025,hub.lat+.025,5),
  lng:randomBetween(hub.lng-.025,hub.lng+.025,5),
  sensors:randomBetween(6,24,0),
  temperature:temp,
  ambient:randomBetween(27,36,1),
  humidity:randomBetween(32,78,0),
  smoke:randomBetween(0,32,0),
  wind:randomBetween(2,18,1),
  status:temp>=88?'Alert':temp>=72?'Review':'Normal',
  updatedAt:Date.now(),
  history:Array.from({length:6},(_,n)=>Number((temp+(Math.random()*6-3)-(5-n)*.4).toFixed(1)))
 }})
}
function getMonitorSites(){
 try{
  const saved=localStorage.getItem('fg_monitor_sites');
  if(saved){
   const parsed=JSON.parse(saved);
   if(Array.isArray(parsed)&&parsed.length){
    let updated=false;
    parsed.forEach(site=>{
     const match=/^SITE-(\d{3})$/.exec(site.id||'');
     if(site.city!=='Ahmedabad District, Gujarat'||!match)return;
     const index=Number(match[1])-1,hub=industrialHubs[index];
     if(!hub)return;
     site.area=hub.area;site.city=hub.city;
     site.lat=randomBetween(hub.lat-.025,hub.lat+.025,5);
     site.lng=randomBetween(hub.lng-.025,hub.lng+.025,5);
     updated=true;
    });
    if(updated)localStorage.setItem('fg_monitor_sites',JSON.stringify(parsed));
    return parsed;
   }
  }
  const sites=createMonitorSites();localStorage.setItem('fg_monitor_sites',JSON.stringify(sites));return sites;
 }catch(error){console.error('Unable to load saved monitoring sites',error);return createMonitorSites()}
}
const monitorSites=getMonitorSites();
function store(key,seed){const raw=localStorage.getItem(key);if(!raw&&seed)localStorage.setItem(key,JSON.stringify(seed));try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return seed||[]}}
const facilities=store('fg_facilities',seedFacilities);
const incidents=store('fg_incidents',seedIncidents);
function saveIncidents(){localStorage.setItem('fg_incidents',JSON.stringify(incidents))}
function saveFacilities(){localStorage.setItem('fg_facilities',JSON.stringify(facilities))}
function acknowledgedAlertIds(){try{const ids=JSON.parse(localStorage.getItem('fg_acknowledged_alerts')||'[]');return new Set(Array.isArray(ids)?ids:[])}catch(error){console.error('Unable to read alert acknowledgement state',error);return new Set()}}
function saveAcknowledgedAlertIds(ids){localStorage.setItem('fg_acknowledged_alerts',JSON.stringify(Array.from(ids)))}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function riskLabel(n){return n>=61?'Critical':n>=41?'High':n>=21?'Moderate':'Low'}
function severityBadge(s){const m={Critical:'danger',High:'warning',Moderate:'primary',Low:'success'};return `<span class="badge badge-soft-${m[s]||'primary'}">${esc(s)}</span>`}
function statusBadge(s){const m={Active:'danger',Monitoring:'warning',Resolved:'success'};return `<span class="badge badge-soft-${m[s]||'primary'}">${esc(s)}</span>`}
function shell(page,title,subtitle,content){
 const alertCount=incidents.filter(i=>i.status!=='Resolved').length;
 const activeUser=sessionStorage.getItem('fg_active_email')||'';
 return `<div class="app-shell"><aside class="sidebar d-flex flex-column" id="sidebar">
 <div class="sidebar-brand d-flex align-items-center gap-2"><div class="brand-mark"><i class="bi bi-shield-check fs-5"></i></div><div><div class="brand-name">FIREGUARD</div><div class="brand-subtitle">Safety Operations</div></div></div>
 <nav class="sidebar-nav px-2 py-3 flex-grow-1">${PAGES.map(p=>`<a href="${p[1]}" class="${p[0]===page?'active':''}"><i class="bi ${p[3]}"></i><span>${p[2]}</span></a>`).join('')}</nav>
 <div class="sidebar-footer"><div class="d-flex align-items-center gap-2"><div class="operator-avatar">${activeUser?esc(activeUser.slice(0,2).toUpperCase()):'OP'}</div><div class="flex-grow-1"><div class="small fw-semibold">${activeUser?esc(activeUser):'Operations user'}</div><div class="small" style="color:#9fabc0">${activeUser?'Local, unverified session':'Workspace access'}</div></div><a class="sidebar-account-link" id="accountAction" href="${activeUser?'#':'login.html'}" aria-label="${activeUser?'Sign out':'Official sign in'}" title="${activeUser?'Sign out':'Official sign in'}"><i class="bi ${activeUser?'bi-box-arrow-right':'bi-box-arrow-in-right'}"></i></a></div></div></aside>
 <div class="sidebar-backdrop" id="backdrop"></div><main class="main-area"><header class="topbar d-flex align-items-center justify-content-between px-3 px-lg-4">
 <div class="d-flex align-items-center gap-3"><button class="btn btn-dark-subtle mobile-menu" id="menuBtn" aria-label="Open navigation"><i class="bi bi-list fs-5"></i></button><div><h1 class="h5 mb-0">${title}</h1><div class="topbar-subtitle">${subtitle}</div></div></div>
 <div class="d-flex align-items-center gap-3"><span class="topbar-date d-none d-md-inline"><span class="workspace-header-dot me-2"></span>Operations workspace <span class="text-muted ms-1" id="localClock"></span></span><button class="btn btn-dark-subtle notification-button position-relative" title="Open alert centre" aria-label="Open alert centre, ${alertCount} unresolved alerts" onclick="location.href='alert-centre.html'"><i class="bi bi-bell"></i>${alertCount?`<span class="notification-count">${alertCount}</span>`:''}</button></div>
 </header><div class="main-content">${content}</div></main></div>`;
}
function initShell(){const app=document.getElementById('app');const page=document.body.dataset.page;app.innerHTML=shell(page,pageTitle(page)[0],pageTitle(page)[1],pageContent(page));bindCommon()}
function pageTitle(p){const o={dashboard:['Dashboard','System overview and operational status'],monitoring:['Live Site Map','Facility locations and active observations'],report:['Report Incident','Register a verified incident'],classification:['Source Classification','Review the likely thermal source'],risk:['Risk & Priority','Calculate response priority'],alerts:['Alert Centre','Active and recent alerts'],facilities:['Facilities','Managed industrial facilities'],history:['Incident History','Search and manage incident records'],reports:['Reports','Summaries and exports'],emergency:['Emergency Guide','Immediate response information'],settings:['Settings','Preferences and local data']};return o[p]||['FIREGUARD','Industrial Fire Monitoring']}
function kpi(label,value,icon,theme='primary',note=''){return `<div class="card kpi-card"><div class="card-body d-flex justify-content-between"><div><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div>${note?`<div class="small text-muted mt-1">${note}</div>`:''}</div><div class="kpi-icon text-${theme==='danger'?'danger':theme==='success'?'success':'primary'}"><i class="bi ${icon}"></i></div></div></div>`}
function pageContent(p){switch(p){
 case'dashboard':return dashboard();
 case'monitoring':return monitoring();
 case'report':return reportPage();
 case'classification':return classification();
 case'risk':return riskPage();
 case'alerts':return alerts();
 case'facilities':return facilitiesPage();
 case'history':return history();
 case'reports':return reports();
 case'emergency':return emergency();
 case'settings':return settings();
 default:return ''}}
function dashboard(){
 const active=incidents.filter(i=>i.status==='Active').length;
 const rows=incidents.slice(0,5).map(i=>`<tr><td class="fw-semibold">${i.id}</td><td>${esc(i.facility)}</td><td>${esc(i.location)}</td><td>${severityBadge(i.severity)}</td><td>${statusBadge(i.status)}</td></tr>`).join('');
 const counts={Normal:monitorSites.filter(s=>siteCondition(s)==='Normal').length,Review:monitorSites.filter(s=>siteCondition(s)==='Review').length,Alert:monitorSites.filter(s=>siteCondition(s)==='Alert').length};
 const attention=monitorSites.slice().sort((a,b)=>b.temperature-a.temperature).slice(0,4).map(s=>`<a class="attention-site" href="live-monitoring.html?site=${encodeURIComponent(s.id)}"><span class="attention-site-indicator" style="--site-color:${siteColor(s)}"></span><span class="flex-grow-1"><strong>${esc(s.name)}</strong><small>${esc(s.area)} · ${s.id}</small></span><span class="text-end"><strong>${s.temperature.toFixed(1)}°C</strong><small>${siteCondition(s)}</small></span><i class="bi bi-chevron-right"></i></a>`).join('');
 return `<div class="dashboard-welcome d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3"><div><div class="small text-muted">Operations overview</div><h2 class="h5 mb-1 mt-1">Today’s activity</h2><div class="small text-muted">Review incident records and simulated site telemetry.</div></div><div class="d-flex gap-2"><a class="btn btn-dark-subtle" href="live-monitoring.html"><i class="bi bi-map me-1"></i>Open site map</a><a class="btn btn-primary" href="report-incident.html"><i class="bi bi-plus-lg me-1"></i>Report incident</a></div></div>
 <div class="row g-3 mb-3"><div class="col-sm-6 col-xl-3">${kpi('Active incidents',active,'bi-exclamation-triangle','danger','Requires review')}</div><div class="col-sm-6 col-xl-3">${kpi('Registered sites',monitorSites.length,'bi-building','success','Operations facilities')}</div><div class="col-sm-6 col-xl-3">${kpi('Sites needing review',counts.Alert+counts.Review,'bi-thermometer-high','danger','Based on simulated thresholds')}</div><div class="col-sm-6 col-xl-3">${kpi('Resolved incidents',incidents.filter(i=>i.status==='Resolved').length,'bi-check2-circle','success','Current record set')}</div></div>
 <div class="row g-3 mb-3"><div class="col-xl-5"><div class="card h-100"><div class="card-header"><strong>Site health snapshot</strong><span class="small text-muted ms-auto">Simulated readings</span></div><div class="card-body"><div class="health-summary"><div class="health-summary-item"><span class="health-dot" style="--site-color:#16835d"></span><strong>${counts.Normal}</strong><span>Normal</span></div><div class="health-summary-item"><span class="health-dot" style="--site-color:#d88b16"></span><strong>${counts.Review}</strong><span>Review</span></div><div class="health-summary-item"><span class="health-dot" style="--site-color:#dc3545"></span><strong>${counts.Alert}</strong><span>Alert</span></div></div><a href="live-monitoring.html" class="btn btn-dark-subtle w-100 mt-3">View all sites and readings</a></div></div></div><div class="col-xl-7"><div class="card h-100"><div class="card-header"><strong>Sites needing attention</strong><span class="small text-muted ms-auto">Highest reported temperatures</span></div><div class="attention-site-list">${attention}</div></div></div></div>
 <div class="card"><div class="card-header"><strong>Recent incidents</strong><a class="small text-decoration-none ms-auto" href="incident-history.html">View incident history <i class="bi bi-arrow-right"></i></a></div><div class="table-responsive"><table class="table table-hover mb-0"><thead><tr><th>ID</th><th>Facility</th><th>Location</th><th>Severity</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div></div>
 <p class="small text-muted mt-3 mb-0"><i class="bi bi-info-circle me-1"></i>Factory markers and temperature readings are simulated and are not connected to field sensors.</p>`;
}
function monitoring(){
 const siteOptions=monitorSites.map(s=>`<option value="${esc(s.id)}">${esc(s.name)} — ${esc(s.area)}</option>`).join('');
 return `<div class="map-intro d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3"><div><div class="small text-muted">Satellite fire monitoring · India</div><h2 class="h5 mb-0 mt-1">Industrial fire observation map</h2></div><div class="d-flex flex-wrap align-items-center gap-2"><span class="telemetry-chip"><i class="bi bi-satellite me-1"></i>NASA imagery layers</span><button class="btn btn-dark-subtle" id="refreshSites"><i class="bi bi-arrow-repeat me-1"></i>Refresh site readings</button><a class="btn btn-primary" href="report-incident.html"><i class="bi bi-plus-lg me-1"></i>Report incident</a></div></div>
 <div class="row g-3">
 <div class="col-xl-8"><section class="card site-map-card"><div class="map-toolbar d-flex justify-content-between align-items-center"><div><strong>FIRMS hotspots and industrial sites</strong><span class="small text-muted ms-2">${monitorSites.length} local site markers</span></div><button class="btn btn-sm btn-dark-subtle" id="fitAllSites"><i class="bi bi-arrows-fullscreen me-1"></i>View all sites</button></div><div id="factoryMap" class="leaflet-map" role="application" aria-label="Map of NASA thermal anomalies and industrial site markers across India"></div><div class="map-attribution-note"><i class="bi bi-map me-1"></i>Base map and mapped industrial features © OpenStreetMap · satellite, thermal anomaly and land-cover overlays © NASA GIBS · FIRMS observations are satellite detections, not confirmed industrial fires. Local site markers are illustrative.</div></section>
 <div class="card mt-3"><div class="card-header"><strong>Registered sites</strong><span class="small text-muted ms-auto" id="siteCountLabel">${monitorSites.length} sites</span></div><div class="table-responsive"><table class="table table-hover"><thead><tr><th>Site</th><th>Area</th><th>Temperature</th><th>Condition</th><th>Updated</th></tr></thead><tbody id="siteRows"></tbody></table></div></div></div>
 <div class="col-xl-4">
 <div class="card mb-3"><div class="card-header"><strong>Mapped industrial facilities</strong><span class="badge badge-soft-warning ms-auto" id="osmStatus">Checking connection</span></div><div class="card-body"><p class="small text-muted mb-2">Load OpenStreetMap industrial features for the visible area. Zoom in to a city or industrial district first.</p><button class="btn btn-dark-subtle btn-sm w-100" id="loadOsmFacilities" disabled><i class="bi bi-building me-1"></i>Load facilities for map area</button><div class="small text-muted mt-2" id="osmMessage" aria-live="polite">Start the local server to search mapped industrial features.</div></div></div>
 <div class="card mb-3"><div class="card-header"><strong>NASA FIRMS observations</strong><span class="badge badge-soft-warning ms-auto" id="firmsStatus">Checking connection</span></div><div class="card-body">
 <div class="row g-2">
  <div class="col-12"><label class="form-label" for="firmsSource">Satellite source</label><select class="form-select form-select-sm" id="firmsSource"><option value="VIIRS_NOAA21_NRT">VIIRS NOAA-21 · near real-time</option><option value="VIIRS_NOAA20_NRT">VIIRS NOAA-20 · near real-time</option><option value="VIIRS_SNPP_NRT">VIIRS Suomi-NPP · near real-time</option><option value="MODIS_NRT">MODIS · near real-time</option><option value="VIIRS_NOAA21_SP">VIIRS NOAA-21 · archive</option><option value="VIIRS_NOAA20_SP">VIIRS NOAA-20 · archive</option><option value="VIIRS_SNPP_SP">VIIRS Suomi-NPP · archive</option><option value="MODIS_SP">MODIS · archive</option></select></div>
  <div class="col-7"><label class="form-label" for="firmsDate">Observation date <span class="fw-normal text-muted">(blank = latest)</span></label><input class="form-control form-control-sm" id="firmsDate" type="date" max="${new Date().toISOString().slice(0,10)}"></div>
  <div class="col-5"><label class="form-label" for="firmsDays">Days</label><select class="form-select form-select-sm" id="firmsDays"><option value="1">1 day</option><option value="3">3 days</option><option value="5">5 days</option></select></div>
  <div class="col-12"><button class="btn btn-primary btn-sm w-100" id="loadFirms" disabled><i class="bi bi-cloud-download me-1"></i>Load hotspots for map area</button></div>
 </div>
 <div class="small text-muted mt-2" id="firmsMessage" aria-live="polite">Start the local server with a FIRMS MAP_KEY to load satellite detections.</div>
 <div class="hotspot-summary mt-3" id="hotspotSummary">No FIRMS observations loaded.</div>
 <div class="hotspot-timeline mt-3" id="hotspotTimeline"></div>
 <div class="hotspot-feed mt-3" id="hotspotRows"></div>
 </div></div>
 <div class="card mb-3"><div class="card-header"><strong>Find an industrial site</strong></div><div class="card-body"><label class="form-label" for="siteSearch">Search by site name, ID, type or area</label><div class="input-group"><input class="form-control" id="siteSearch" list="siteSuggestions" placeholder="e.g. SITE-004 or Aster"><datalist id="siteSuggestions">${siteOptions}</datalist><button class="btn btn-primary" id="searchSite" aria-label="Find site"><i class="bi bi-search"></i></button></div><div class="small text-muted mt-2">Choose a result or enter a search term to find a site.</div></div></div>
 <div class="card"><div class="card-header"><strong>Site live details</strong><span class="badge badge-soft-primary ms-auto" id="selectedSiteBadge">Select a site</span></div><div class="card-body" id="siteDetails"><div class="map-empty-state"><i class="bi bi-geo-alt fs-3 d-block mb-2"></i><span>Select a factory pin or search for a registered site to see its simulated readings.</span></div></div></div></div></div>`;
}
function reportPage(){
 const opts=monitorSites.map(f=>`<option>${esc(f.name)}</option>`).join('');
 return `<div class="row justify-content-center"><div class="col-xl-9"><form id="incidentForm" class="card"><div class="card-header px-4 py-3"><strong>Incident Details</strong></div><div class="card-body p-4"><div class="row g-3">
 <div class="col-md-6"><label class="form-label">Facility</label><select name="facility" class="form-select" required>${opts}</select></div><div class="col-md-6"><label class="form-label">Location</label><input name="location" class="form-control" placeholder="e.g. Tank Farm C" required></div>
 <div class="col-md-4"><label class="form-label">Date</label><input name="date" type="date" class="form-control" required></div><div class="col-md-4"><label class="form-label">Time</label><input name="time" type="time" class="form-control" required></div><div class="col-md-4"><label class="form-label">Category</label><select name="category" class="form-select"><option>Industrial Fire</option><option>Gas Flare</option><option>Agricultural Burning</option><option>Mining Activity</option><option>Wildfire</option><option>Other Thermal Source</option></select></div>
 <div class="col-md-6"><label class="form-label">Severity</label><select name="severity" class="form-select"><option>Low</option><option>Moderate</option><option selected>High</option><option>Critical</option></select></div><div class="col-md-6"><label class="form-label">Reporter</label><input name="reporter" class="form-control" required></div>
 <div class="col-12"><label class="form-label">Description</label><textarea name="description" class="form-control" rows="4" required></textarea></div></div></div><div class="card-footer px-4 py-3 d-flex justify-content-end gap-2"><button type="reset" class="btn btn-dark-subtle">Clear</button><button class="btn btn-primary" type="submit"><i class="bi bi-plus-circle me-1"></i>Register Incident</button></div></form></div></div>`;
}
function classification(){
 return `<div class="row g-3"><div class="col-lg-5"><div class="card"><div class="card-header"><strong>Observation details</strong></div><div class="card-body p-4"><form id="classForm"><div class="row g-3"><div class="col-12"><label class="form-label">Estimated temperature</label><div class="input-group"><input class="form-control" name="temp" type="number" min="0" max="2000" value="85" required><span class="input-group-text">°C</span></div></div><div class="col-12"><label class="form-label">Area type</label><select class="form-select" name="context"><option>Industrial facility</option><option>Open agricultural land</option><option>Mining or quarry area</option><option>Fuel or storage area</option><option>Wildland or forest area</option></select></div><div class="col-12"><label class="form-label">Thermal pattern</label><select class="form-select" name="pattern"><option>Isolated hotspot</option><option>Large continuous area</option><option>Periodic flare or plume</option><option>Multiple scattered hotspots</option><option>Unclear thermal source</option></select></div><div class="col-12"><label class="form-label">Additional evidence</label><select class="form-select" name="evidence"><option>Visible smoke or flame</option><option>Temperature change only</option><option>Known scheduled activity</option><option>No additional evidence</option></select></div></div><button class="btn btn-primary w-100 mt-4"><i class="bi bi-stars me-1"></i>Classify source</button></form></div></div></div>
 <div class="col-lg-7"><div class="card h-100"><div class="card-header d-flex justify-content-between"><strong>Classification result</strong><span class="badge badge-soft-primary">Rule-based review</span></div><div class="card-body" id="classResult"><div class="classification-empty"><i class="bi bi-clipboard2-pulse"></i><strong>Ready for assessment</strong><span>Enter the observation details and select “Classify source”.</span></div></div></div></div></div>
 <p class="small text-muted mt-3 mb-0">Use this classification as an initial screening aid. Confirm severity through an on-site assessment and applicable safety procedures.</p>`;
}
function riskPage(){
 return `<div class="row g-3"><div class="col-lg-5"><div class="card"><div class="card-header"><strong>Incident factors</strong></div><div class="card-body p-4"><form id="riskForm"><label class="form-label">Temperature level</label><select class="form-select mb-3" name="temp"><option value="10">Normal — below 50°C</option><option value="20" selected>Elevated — 50 to 100°C</option><option value="30">Severe — above 100°C</option></select><label class="form-label">Distance to critical assets</label><select class="form-select mb-3" name="proximity"><option value="10">Distant — 500 m or more</option><option value="25" selected>Nearby — 100 to 500 m</option><option value="35">Immediate — under 100 m</option></select><label class="form-label">Potential for spread</label><select class="form-select mb-3" name="spread"><option value="10">Low — contained area</option><option value="20" selected>Moderate — possible spread</option><option value="30">High — fast-moving or escalating</option></select><label class="form-label">People at or near the area</label><select class="form-select mb-3" name="people"><option value="5">None reported</option><option value="15" selected>Small work group</option><option value="25">Public or large workforce</option></select><button class="btn btn-primary w-100"><i class="bi bi-shield-check me-1"></i>Calculate response priority</button></form></div></div></div>
 <div class="col-lg-7"><div class="card h-100"><div class="card-header d-flex justify-content-between"><strong>Priority assessment</strong><span class="badge badge-soft-primary">Illustrative</span></div><div class="card-body d-flex align-items-center p-4" id="riskResult"><div class="w-100 text-center text-muted"><i class="bi bi-speedometer2 fs-1 d-block mb-2"></i>Complete the factors to calculate a priority score.</div></div></div></div></div>
 <div class="card mt-3"><div class="card-body"><div class="d-flex justify-content-between mb-3"><strong class="small">Response priority scale</strong><span class="small text-muted">0–100 points</span></div><div class="assessment-scale"><div style="background:#16835d"></div><div style="background:#3677a9"></div><div style="background:#d88b16"></div><div style="background:#dc3545"></div></div><div class="d-flex justify-content-between mt-2 small"><span class="text-muted">Low</span><span class="text-muted">Moderate</span><span class="text-muted">High</span><span class="text-muted">Critical</span></div></div></div>
 <p class="small text-muted mt-3 mb-0">This score supports prioritization only; it is not an emergency safety standard or substitute for professional assessment.</p>`;
}
function alerts(){
 const alerts=incidents.filter(i=>i.status!=='Resolved');
 const acknowledged=acknowledgedAlertIds();
 return `<div class="card"><div class="card-header"><div><strong>Unresolved alerts</strong><div class="small text-muted mt-1">${alerts.length} incidents require monitoring</div></div><button class="btn btn-dark-subtle ms-auto" id="ackAll" ${alerts.every(i=>acknowledged.has(i.id))?'disabled':''}><i class="bi bi-check2-all me-1"></i>Acknowledge all</button></div><div class="card-body p-0">${alerts.map(i=>{const isAcknowledged=acknowledged.has(i.id);return `<div class="alert-row d-flex align-items-start gap-3"><div class="kpi-icon danger"><i class="bi bi-exclamation-triangle"></i></div><div class="flex-grow-1"><div class="d-flex flex-wrap justify-content-between gap-2"><strong>${esc(i.facility)} — ${esc(i.location)}</strong>${severityBadge(i.severity)}</div><div class="small text-muted mt-1">${esc(i.description)}</div><div class="small text-muted mt-2">${esc(i.date)} · ${esc(i.time)}</div></div><button class="btn btn-sm ${isAcknowledged?'btn-dark-subtle':'btn-outline-primary'} acknowledge-one" data-ack-id="${esc(i.id)}" ${isAcknowledged?'disabled':''}>${isAcknowledged?'<i class="bi bi-check2 me-1"></i>Acknowledged':'Acknowledge'}</button></div>`}).join('')||'<div class="data-empty"><div class="text-center"><i class="bi bi-check-circle fs-2 d-block mb-2"></i>No unresolved alerts.</div></div>'}</div></div><p class="small text-muted mt-3">Acknowledgements are saved locally in this browser.</p>`;
}
function facilitiesPage(){
 const cards=monitorSites.map(f=>`<div class="col-md-6 col-xl-3"><div class="card h-100"><div class="card-body"><div class="d-flex justify-content-between"><span class="kpi-icon"><i class="bi bi-building"></i></span>${siteBadge(f)}</div><h2 class="h6 mt-3 mb-1">${esc(f.name)}</h2><div class="small text-muted">${esc(f.type)} · ${f.id}</div><hr><div class="small"><div class="d-flex justify-content-between"><span class="text-muted">Area</span><strong>${esc(f.area)}</strong></div><div class="d-flex justify-content-between mt-2"><span class="text-muted">Temperature</span><strong>${f.temperature.toFixed(1)}°C</strong></div><div class="d-flex justify-content-between mt-2"><span class="text-muted">Sensor units</span><strong>${f.sensors}</strong></div></div><a href="live-monitoring.html?site=${encodeURIComponent(f.id)}" class="btn btn-dark-subtle w-100 mt-3">Open live map</a></div></div></div>`).join('');
 return `<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><div><strong>${monitorSites.length} registered facilities</strong><div class="small text-muted">Facility locations and operational readings are simulated.</div></div><button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#facilityModal"><i class="bi bi-plus-lg me-1"></i>Register facility</button></div><div class="row g-3">${cards}</div>
 <div class="modal fade" id="facilityModal" tabindex="-1"><div class="modal-dialog"><form class="modal-content card" id="facilityForm"><div class="modal-header"><h5 class="modal-title">Register facility</h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body"><label class="form-label">Factory or site name</label><input name="name" class="form-control mb-3" placeholder="e.g. Horizon Machine Works" required><label class="form-label">Industry type</label><input name="type" class="form-control mb-3" placeholder="e.g. Metal fabrication" required><label class="form-label">Industrial area</label><select name="location" class="form-select" required><option value="">Select an industrial area</option>${industrialHubs.map(hub=>`<option value="${esc(hub.area)}">${esc(hub.area)} — ${esc(hub.city)}</option>`).join('')}</select><div class="small text-muted mt-3">An approximate map location and simulated sensor readings will be generated for this entry.</div></div><div class="modal-footer"><button type="button" class="btn btn-dark-subtle" data-bs-dismiss="modal">Cancel</button><button class="btn btn-primary">Register site</button></div></form></div></div>`;
}
function history(){
 return `<div class="card"><div class="card-header history-toolbar"><div class="history-search"><i class="bi bi-search"></i><input id="historySearch" class="form-control" placeholder="Search ID, facility, category or reporter" aria-label="Search incidents"></div><select id="historyStatus" class="form-select"><option value="">All statuses</option><option>Active</option><option>Monitoring</option><option>Resolved</option></select><select id="historySeverity" class="form-select"><option value="">All severities</option><option>Critical</option><option>High</option><option>Moderate</option><option>Low</option></select><input id="historyFrom" type="date" class="form-control" aria-label="From date"><input id="historyTo" type="date" class="form-control" aria-label="To date"><button class="btn btn-dark-subtle" id="clearHistoryFilters"><i class="bi bi-x-circle me-1"></i>Clear</button></div><div class="history-result-count px-3 py-2 small text-muted" id="historyResultCount"></div><div class="table-responsive"><table class="table table-hover mb-0"><thead><tr><th>ID</th><th>Facility</th><th>Category</th><th>Severity</th><th>Status</th><th>Date / Time</th><th>Update status</th></tr></thead><tbody id="historyRows"></tbody></table></div></div>`;
}
function incidentRowsHtml(items){return items.map(i=>`<tr><td class="fw-semibold">${esc(i.id)}</td><td>${esc(i.facility)}</td><td>${esc(i.category)}</td><td>${severityBadge(i.severity)}</td><td>${statusBadge(i.status)}</td><td>${esc(i.date)}<br><span class="small text-muted">${esc(i.time)}</span></td><td><select class="form-select form-select-sm statusSelect" data-id="${esc(i.id)}" aria-label="Update status for ${esc(i.id)}"><option ${i.status==='Active'?'selected':''}>Active</option><option ${i.status==='Monitoring'?'selected':''}>Monitoring</option><option ${i.status==='Resolved'?'selected':''}>Resolved</option></select></td></tr>`).join('')||'<tr><td colspan="7"><div class="data-empty"><div class="text-center"><i class="bi bi-search fs-3 d-block mb-2"></i>No incidents match these filters.</div></div></td></tr>'}
function reports(){
 return `<div class="row g-3"><div class="col-md-6"><div class="card h-100"><div class="card-body"><i class="bi bi-file-earmark-spreadsheet fs-2 text-primary"></i><h2 class="h5 mt-3">Incident CSV Export</h2><p class="text-muted small">Download incident records for spreadsheet analysis.</p><button class="btn btn-primary" id="exportCsv"><i class="bi bi-download me-1"></i>Export CSV</button></div></div></div><div class="col-md-6"><div class="card h-100"><div class="card-body"><i class="bi bi-printer fs-2 text-primary"></i><h2 class="h5 mt-3">Printable Summary</h2><p class="text-muted small">Open a print-ready version of the current incident overview.</p><button class="btn btn-dark-subtle" id="printReport"><i class="bi bi-printer me-1"></i>Print / Save PDF</button></div></div></div></div>
 <div class="card mt-3"><div class="card-header px-3 py-3"><strong>Report Summary</strong></div><div class="card-body"><div class="row g-3"><div class="col-md-4"><span class="text-muted d-block">Total incidents</span><strong class="fs-3">${incidents.length}</strong></div><div class="col-md-4"><span class="text-muted d-block">Active incidents</span><strong class="fs-3">${incidents.filter(i=>i.status==='Active').length}</strong></div><div class="col-md-4"><span class="text-muted d-block">Registered sites</span><strong class="fs-3">${monitorSites.length}</strong></div></div></div></div>`;
}
function emergency(){
 return `<div class="alert alert-danger border-0 mb-3"><strong><i class="bi bi-exclamation-octagon me-2"></i>Emergency reminder</strong><div class="small mt-1">This website cannot contact emergency services. Follow your facility's approved emergency plan and call the local emergency number.</div></div><div class="row g-3"><div class="col-lg-8"><div class="card"><div class="card-header px-3 py-3"><strong>Immediate Response Checklist</strong></div><div class="card-body"><ol class="timeline"><li class="timeline-item"><strong>Raise alarm</strong><div class="small text-muted">Notify supervisors and follow the site alarm procedure.</div></li><li class="timeline-item"><strong>Evacuate if instructed</strong><div class="small text-muted">Move away from the hazard using marked routes.</div></li><li class="timeline-item"><strong>Contact emergency services</strong><div class="small text-muted">Use the official local emergency number.</div></li><li class="timeline-item"><strong>Do not re-enter</strong><div class="small text-muted">Wait for trained personnel and an official clearance.</div></li></ol></div></div></div><div class="col-lg-4"><div class="card h-100"><div class="card-header px-3 py-3"><strong>Emergency Contacts</strong></div><div class="card-body"><div class="mb-3"><span class="text-muted d-block small">Local Emergency</span><strong>112 / Official local number</strong></div><div class="mb-3"><span class="text-muted d-block small">Site Safety Officer</span><strong>Available in facility plan</strong></div><div><span class="text-muted d-block small">Evacuation Assembly Point</span><strong>See facility map</strong></div></div></div></div></div>`;
}
function settings(){
 const prefs=getDisplayPreferences();
 return `<div class="row g-3"><div class="col-lg-6"><div class="card"><div class="card-header"><strong>Display preferences</strong></div><div class="card-body p-4"><div class="preference-row"><div><strong>Compact layout</strong><span>Reduce spacing in cards and tables.</span></div><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="compactView" ${prefs.compact?'checked':''}><label class="form-check-label visually-hidden" for="compactView">Compact layout</label></div></div><div class="preference-row"><div><strong>Reduce motion</strong><span>Limit interface transitions and animation.</span></div><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="reduceMotion" ${prefs.reduceMotion?'checked':''}><label class="form-check-label visually-hidden" for="reduceMotion">Reduce motion</label></div></div><div class="small text-muted mt-3">Preferences are saved in this browser.</div></div></div></div><div class="col-lg-6"><div class="card"><div class="card-header"><strong>Local data</strong></div><div class="card-body p-4"><p class="small text-muted">Export or restore incidents, facilities and simulated site telemetry saved in this browser.</p><div class="d-flex gap-2 flex-wrap"><button class="btn btn-dark-subtle" id="backupData"><i class="bi bi-download me-1"></i>Backup JSON</button><button class="btn btn-dark-subtle" id="restoreData"><i class="bi bi-upload me-1"></i>Restore JSON</button><button class="btn btn-outline-danger" id="resetData"><i class="bi bi-arrow-counterclockwise me-1"></i>Reset local data</button><input type="file" id="restoreFile" accept=".json" hidden></div></div></div></div></div>`;
}
function getDisplayPreferences(){try{return JSON.parse(localStorage.getItem('fg_display_preferences')||'{}')}catch(error){console.error('Unable to read display preferences',error);return {}}}
function applyDisplayPreferences(){
 const prefs=getDisplayPreferences();
 document.body.classList.toggle('compact-mode',Boolean(prefs.compact));
 document.body.classList.toggle('reduce-motion',Boolean(prefs.reduceMotion));
 const compact=document.getElementById('compactView'),motion=document.getElementById('reduceMotion');
 if(compact)compact.checked=Boolean(prefs.compact);
 if(motion)motion.checked=Boolean(prefs.reduceMotion);
}
function siteCondition(site){return site.temperature>=88?'Alert':site.temperature>=72?'Review':'Normal'}
function siteColor(site){return siteCondition(site)==='Alert'?'#dc3545':siteCondition(site)==='Review'?'#d88b16':'#16835d'}
function siteBadge(site){const condition=siteCondition(site),style=condition==='Alert'?'badge-soft-danger':condition==='Review'?'badge-soft-warning':'badge-soft-success';return `<span class="badge ${style}">${condition}</span>`}
function siteUpdatedLabel(timestamp){const seconds=Math.max(0,Math.floor((Date.now()-timestamp)/1000));return seconds<5?'just now':`${seconds}s ago`}
function initFactoryMap(){
 const mapElement=document.getElementById('factoryMap');
 if(!mapElement)return;
 if(typeof L==='undefined'){mapElement.innerHTML='<div class="map-load-error"><i class="bi bi-wifi-off fs-3 d-block mb-2"></i>Map tiles could not be loaded. Check your internet connection and reload this page.</div>';return}
 const map=L.map(mapElement,{scrollWheelZoom:true}).setView([22.8,79.5],5);
 const gibsRoot='https://gibs.earthdata.nasa.gov';
 const currentObservationDate=new Date().toISOString().slice(0,10);
 const satelliteUrl=date=>`${gibsRoot}/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${date||'default'}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;
 const streets=L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'}).addTo(map);
 const satellite=L.tileLayer(satelliteUrl('default'),{maxNativeZoom:9,maxZoom:18,attribution:'Imagery &copy; <a href="https://earthdata.nasa.gov/gibs" target="_blank" rel="noopener">NASA GIBS</a>'});
 const landCover=L.tileLayer(`${gibsRoot}/wmts/epsg3857/best/MODIS_Combined_L3_IGBP_Land_Cover_Type_Annual/default/2024-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png`,{maxNativeZoom:8,maxZoom:18,opacity:.62,attribution:'Land cover &copy; <a href="https://earthdata.nasa.gov/gibs" target="_blank" rel="noopener">NASA GIBS (2024)</a>'});
 const thermalAnomalies=L.tileLayer.wms(`${gibsRoot}/wms/epsg3857/best/wms.cgi`,{layers:'VIIRS_NOAA21_Thermal_Anomalies_375m_All',format:'image/png',transparent:true,version:'1.1.1',time:currentObservationDate,attribution:'Thermal anomalies &copy; NASA GIBS / VIIRS NOAA-21'}).addTo(map);
 const siteLayer=L.featureGroup().addTo(map);
 const osmFacilityLayer=L.featureGroup();
 const hotspotLayer=L.featureGroup();
 L.control.layers({'OpenStreetMap streets':streets,'NASA MODIS satellite imagery':satellite},{'NASA VIIRS thermal anomalies':thermalAnomalies,'NASA MODIS land cover (2024)':landCover,'Illustrative industrial site markers':siteLayer,'OpenStreetMap industrial features':osmFacilityLayer,'NASA FIRMS hotspot detections':hotspotLayer},{collapsed:false}).addTo(map);
 const markerBySite=new Map();
 const markerByHotspot=new Map();
 let selectedSiteId=null;
 let hotspotRecords=[];
 let osmFacilities=[];
 let osmLoaded=false;
 let osmBounds=null;
 let lastFirmsData=null;
 let firmsReady=false;
 let osmReady=false;
 const firmsStatus=document.getElementById('firmsStatus');
 const firmsMessage=document.getElementById('firmsMessage');
 const firmsButton=document.getElementById('loadFirms');
 const firmsDate=document.getElementById('firmsDate');
 const osmStatus=document.getElementById('osmStatus');
 const osmMessage=document.getElementById('osmMessage');
 const osmButton=document.getElementById('loadOsmFacilities');
 function setFirmsStatus(label,kind){
  firmsStatus.className=`badge ${kind==='success'?'badge-soft-success':kind==='danger'?'badge-soft-danger':'badge-soft-warning'} ms-auto`;
  firmsStatus.textContent=label;
 }
 function setOsmStatus(label,kind){
  osmStatus.className=`badge ${kind==='success'?'badge-soft-success':kind==='danger'?'badge-soft-danger':'badge-soft-warning'} ms-auto`;
  osmStatus.textContent=label;
 }
 function updateTimeLayers(){
  const date=firmsDate.value;
  satellite.setUrl(satelliteUrl(date||'default'));
  thermalAnomalies.setParams({time:date||currentObservationDate});
 }
 function confidenceInfo(value){
  const raw=String(value??'').trim(),normalized=raw.toLowerCase(),numeric=Number(raw);
  if(normalized==='h'||normalized==='high')return {label:'High',rank:3,raw};
  if(normalized==='n'||normalized==='nominal')return {label:'Nominal',rank:2,raw};
  if(normalized==='l'||normalized==='low')return {label:'Low',rank:1,raw};
  if(raw!==''&&Number.isFinite(numeric)){
   const label=numeric>=80?'High':numeric>=30?'Nominal':'Low';
   return {label:`${numeric}% · ${label}`,rank:numeric>=80?3:numeric>=30?2:1,raw};
  }
  return {label:'Not reported',rank:0,raw:'Not reported'};
 }
 function distanceKm(lat1,lon1,lat2,lon2){
  const rad=value=>value*Math.PI/180,deltaLat=rad(lat2-lat1),deltaLon=rad(lon2-lon1);
  const a=Math.sin(deltaLat/2)**2+Math.cos(rad(lat1))*Math.cos(rad(lat2))*Math.sin(deltaLon/2)**2;
  return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
 }
 function classifyHotspot(hotspot){
  const confidence=confidenceInfo(hotspot.confidence);
  const facilityLayerLoaded=osmLoaded&&osmBounds&&osmBounds.contains([hotspot.latitude,hotspot.longitude]);
  const nearest=facilityLayerLoaded?osmFacilities.reduce((best,facility)=>{
   const distance=distanceKm(hotspot.latitude,hotspot.longitude,facility.latitude,facility.longitude);
   return !best||distance<best.distance?{facility,distance}:best;
  },null):null;
  const near=nearest&&nearest.distance<=5;
  const priority=near&&confidence.rank===3?'Priority review':near||confidence.rank===3?'Review':'Monitor';
  const color=priority==='Priority review'?'#dc3545':priority==='Review'?'#d88b16':'#3677a9';
  return {confidence,nearest,near,priority,color,facilityLayerLoaded:Boolean(facilityLayerLoaded)};
 }
 function observationDateTime(hotspot){
  return `${hotspot.acq_date||'Date not reported'}${hotspot.acq_time?` ${hotspot.acq_time} UTC`:''}`;
 }
 function renderHotspotResults(data){
  hotspotLayer.clearLayers();
  markerByHotspot.clear();
  lastFirmsData=data;
  hotspotRecords=data.hotspots.map((hotspot,index)=>({...hotspot,key:String(index),classification:classifyHotspot(hotspot)}));
  const priorityCount=hotspotRecords.filter(item=>item.classification.priority==='Priority review').length;
  const nearCount=hotspotRecords.filter(item=>item.classification.near).length;
  const proximityChecked=hotspotRecords.filter(item=>item.classification.facilityLayerLoaded).length;
  const proximitySummary=osmLoaded?`OSM proximity: ${nearCount} nearby / ${proximityChecked} evaluated`:'Load OSM features to assess industrial proximity';
  document.getElementById('hotspotSummary').innerHTML=`<strong>${data.count}</strong> FIRMS detections · <strong>${priorityCount}</strong> priority reviews · ${esc(proximitySummary)}`;
  const dailyCounts=new Map();
  hotspotRecords.forEach(item=>dailyCounts.set(item.acq_date||'Unknown date',(dailyCounts.get(item.acq_date||'Unknown date')||0)+1));
  const daily=[...dailyCounts.entries()].sort((a,b)=>a[0].localeCompare(b[0]));
  const maxDaily=Math.max(1,...daily.map(item=>item[1]));
  document.getElementById('hotspotTimeline').innerHTML=daily.length?`<strong class="small d-block mb-2">Archive detections by day</strong>${daily.map(([date,count])=>`<div class="archive-day"><span>${esc(date)}</span><span class="archive-day-bar"><i style="width:${Math.max(3,count/maxDaily*100)}%"></i></span><strong>${count}</strong></div>`).join('')}`:'<div class="small text-muted">No detections in this date range.</div>';
  hotspotRecords.forEach((item,index)=>{
   if(index>=3000)return;
   const details=item.classification,point=L.circleMarker([item.latitude,item.longitude],{radius:details.priority==='Priority review'?8:6,color:'#fff',weight:1.5,fillColor:details.color,fillOpacity:.92}).addTo(hotspotLayer);
   const nearby=details.nearest&&details.near?`${esc(details.nearest.facility.name)} · ${details.nearest.distance.toFixed(1)} km from mapped industrial feature`:details.facilityLayerLoaded?'No OSM industrial feature within 5 km':'Load OSM industrial features to assess proximity';
   point.bindPopup(`<div class="hotspot-popup"><strong>${esc(details.priority)}</strong><span>NASA FIRMS · ${esc(item.satellite||item.instrument||'Satellite')}</span><span>Confidence: ${esc(details.confidence.label)}</span><span>FRP: ${item.frp===null?'Not reported':`${item.frp} MW`}</span><span>Brightness: ${item.brightness===null?'Not reported':`${item.brightness} K`}</span><span>${esc(observationDateTime(item))}</span><span>${nearby}</span></div>`);
   markerByHotspot.set(item.key,point);
  });
  const priorityOrder={'Priority review':0,'Review':1,'Monitor':2};
  const ranked=hotspotRecords.slice().sort((a,b)=>priorityOrder[a.classification.priority]-priorityOrder[b.classification.priority]||b.classification.confidence.rank-a.classification.confidence.rank).slice(0,10);
  document.getElementById('hotspotRows').innerHTML=ranked.length?`<strong class="small d-block mb-2">Classified detections</strong>${ranked.map(item=>`<div class="hotspot-row"><div class="hotspot-row-copy"><strong>${esc(item.classification.priority)}</strong><span>${esc(item.classification.confidence.label)} confidence · ${esc(observationDateTime(item))}</span><small>${item.classification.near?`${esc(item.classification.nearest.facility.name)} · ${item.classification.nearest.distance.toFixed(1)} km from OSM feature`:item.classification.facilityLayerLoaded?'No OSM industrial feature within 5 km':'Load OSM features for proximity classification'}${item.frp===null?'':` · ${item.frp} MW FRP`}</small></div><button class="btn btn-sm btn-dark-subtle hotspot-focus" data-hotspot-key="${esc(item.key)}" type="button">View</button></div>`).join('')}`:'<div class="small text-muted">No FIRMS detections to classify for this query.</div>';
  document.querySelectorAll('.hotspot-focus').forEach(button=>button.addEventListener('click',()=>{
   const item=hotspotRecords.find(record=>record.key===button.dataset.hotspotKey),marker=markerByHotspot.get(button.dataset.hotspotKey);
   if(item&&marker){map.setView([item.latitude,item.longitude],Math.max(map.getZoom(),8));marker.openPopup()}
  }));
  const range=data.requestedDate?`${data.requestedDate} · ${data.days} day(s)`:`latest available · ${data.days} day(s)`;
  firmsMessage.textContent=`${data.source} · ${range} · retrieved ${new Date(data.retrievedAt).toLocaleString()}. Showing ${Math.min(data.count,3000)} of ${data.count} map markers.`;
 }
 function renderSiteRows(){
  const query=document.getElementById('siteSearch').value.trim().toLowerCase();
  const visible=monitorSites.filter(s=>`${s.id} ${s.name} ${s.type} ${s.area} ${s.city}`.toLowerCase().includes(query));
  document.getElementById('siteCountLabel').textContent=`${visible.length} of ${monitorSites.length} sites`;
  document.getElementById('siteRows').innerHTML=visible.map(s=>`<tr class="site-row" data-site-id="${s.id}" tabindex="0"><td><strong>${esc(s.name)}</strong><span class="d-block small text-muted">${s.id} · ${esc(s.type)}</span></td><td>${esc(s.area)}</td><td class="fw-semibold">${s.temperature.toFixed(1)}°C</td><td>${siteBadge(s)}</td><td class="small text-muted">${siteUpdatedLabel(s.updatedAt)}</td></tr>`).join('')||'<tr><td colspan="5" class="text-center text-muted py-4">No matching sites. Try another name, ID, type or area.</td></tr>';
  document.querySelectorAll('.site-row').forEach(row=>{const open=()=>selectSite(row.dataset.siteId,true);row.addEventListener('click',open);row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
 }
 function renderSiteDetails(site){
  const max=Math.max(120,...site.history);
  const trend=site.history.map((v,index)=>`<div class="reading-bar-item"><div class="reading-bar" style="height:${Math.max(8,v/max*68)}px" title="${v.toFixed(1)} °C"></div><span>${index===site.history.length-1?'Now':`-${(site.history.length-1-index)*5}m`}</span></div>`).join('');
  document.getElementById('selectedSiteBadge').innerHTML=siteBadge(site);
  document.getElementById('siteDetails').innerHTML=`<div class="site-detail-heading"><div><span class="small text-muted">${esc(site.id)} · ${esc(site.type)}</span><h2 class="h6 mb-1 mt-1">${esc(site.name)}</h2><div class="small text-muted"><i class="bi bi-geo-alt me-1"></i>${esc(site.area)}, ${esc(site.city)}</div></div><span class="site-condition-dot" style="--site-color:${siteColor(site)}"></span></div>
  <div class="temperature-reading"><div><span class="small text-muted">Current process temperature</span><strong>${site.temperature.toFixed(1)}<small>°C</small></strong></div><div class="text-end"><span class="small text-muted">Ambient</span><strong>${site.ambient.toFixed(1)}°C</strong></div></div>
  <div class="reading-trend-label d-flex justify-content-between"><strong>Temperature trend</strong><span class="small text-muted">Last 30 minutes · simulated</span></div><div class="reading-trend">${trend}</div>
  <div class="site-metric-grid"><div><span>Humidity</span><strong>${site.humidity}%</strong></div><div><span>Smoke index</span><strong>${site.smoke} <small>/ 100</small></strong></div><div><span>Wind speed</span><strong>${site.wind.toFixed(1)} <small>km/h</small></strong></div><div><span>Sensor units</span><strong>${site.sensors} <small>online</small></strong></div></div>
  <div class="site-update-foot"><span><i class="bi bi-arrow-repeat me-1"></i>Updated ${siteUpdatedLabel(site.updatedAt)}</span><span>${site.lat.toFixed(5)}, ${site.lng.toFixed(5)}</span></div>
  <a class="btn btn-dark-subtle w-100 mt-3" href="incident-history.html">View incident history</a>`;
 }
 function selectSite(id,zoom){
  const site=monitorSites.find(s=>s.id===id);if(!site)return;
  selectedSiteId=site.id;
  renderSiteDetails(site);
  const marker=markerBySite.get(id);
  if(marker){if(zoom)map.setView(marker.getLatLng(),16,{animate:true});marker.openPopup()}
  renderSiteRows();
 }
 monitorSites.forEach(site=>{
  const marker=L.circleMarker([site.lat,site.lng],{radius:9,color:'#fff',weight:2,fillColor:siteColor(site),fillOpacity:.95}).addTo(siteLayer);
  marker.bindTooltip(`<strong>${esc(site.name)}</strong><br>${esc(site.id)} · illustrative marker`,{direction:'top',offset:[0,-8]});
  marker.on('click',()=>selectSite(site.id,false));
  markerBySite.set(site.id,marker);
 });
 const bounds=L.latLngBounds(monitorSites.map(s=>[s.lat,s.lng]));
 if(bounds.isValid())map.fitBounds(bounds.pad(.18),{maxZoom:5});
 document.getElementById('siteSearch').addEventListener('input',renderSiteRows);
 document.getElementById('searchSite').addEventListener('click',()=>{
  const term=document.getElementById('siteSearch').value.trim().toLowerCase();
  const site=monitorSites.find(s=>s.id.toLowerCase()===term)||monitorSites.find(s=>`${s.id} ${s.name} ${s.type} ${s.area} ${s.city}`.toLowerCase().includes(term));
  if(site)selectSite(site.id,true);else{document.getElementById('siteDetails').innerHTML='<div class="map-empty-state"><i class="bi bi-search fs-3 d-block mb-2"></i><span>No site found. Try a site ID, name, facility type or area.</span></div>';document.getElementById('selectedSiteBadge').textContent='No match'}
 });
 document.getElementById('siteSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();document.getElementById('searchSite').click()}});
 document.getElementById('fitAllSites').addEventListener('click',()=>map.fitBounds(bounds.pad(.18)));
 document.getElementById('refreshSites').addEventListener('click',()=>updateSiteTelemetry());
 firmsDate.addEventListener('change',updateTimeLayers);
 firmsButton.addEventListener('click',loadFirms);
 osmButton.addEventListener('click',loadOsmFacilities);
 async function loadOsmFacilities(){
  if(!osmReady)return;
  osmButton.disabled=true;
  osmButton.innerHTML='<span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>Loading mapped features';
  setOsmStatus('Loading','warning');
  try{
   const mapBounds=map.getBounds(),bbox=[mapBounds.getWest(),mapBounds.getSouth(),mapBounds.getEast(),mapBounds.getNorth()];
   if((bbox[2]-bbox[0])*(bbox[3]-bbox[1])>100)throw new Error('Zoom in to a city or industrial district before loading mapped facilities.');
   const params=new URLSearchParams({bbox:bbox.map(value=>value.toFixed(5)).join(',')});
   const response=await fetch(`/api/osm/industrial?${params.toString()}`);
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||`OpenStreetMap request failed (${response.status}).`);
   if(!Array.isArray(data.features))throw new Error('OpenStreetMap response did not contain facility features.');
   osmFacilityLayer.clearLayers();
   osmFacilities=data.features.filter(feature=>Number.isFinite(feature.latitude)&&Number.isFinite(feature.longitude));
   osmBounds=L.latLngBounds([data.bbox[1],data.bbox[0]],[data.bbox[3],data.bbox[2]]);
   osmLoaded=true;
   osmFacilities.forEach(facility=>{
    const marker=L.circleMarker([facility.latitude,facility.longitude],{radius:6,color:'#fff',weight:1.5,fillColor:'#6954c8',fillOpacity:.9}).addTo(osmFacilityLayer);
    marker.bindPopup(`<div class="hotspot-popup"><strong>${esc(facility.name)}</strong><span>OpenStreetMap · ${esc(facility.type)}</span><span>Feature location is approximate; OSM coverage may be incomplete.</span></div>`);
   });
   osmFacilityLayer.addTo(map);
   osmMessage.textContent=`${osmFacilities.length} mapped industrial features · retrieved ${new Date(data.retrievedAt).toLocaleString()} · ${data.attribution}. Feature locations are approximate and coverage may be incomplete.`;
   setOsmStatus(`${osmFacilities.length} mapped`,'success');
   if(lastFirmsData)renderHotspotResults(lastFirmsData);
  }catch(error){
   console.error('Unable to load OpenStreetMap industrial features',error);
   osmMessage.textContent=error.message||'Unable to load mapped industrial features.';
   setOsmStatus('Unavailable','danger');
  }finally{
   osmButton.disabled=false;
   osmButton.innerHTML='<i class="bi bi-building me-1"></i>Load facilities for map area';
  }
 }
 async function loadFirms(){
  if(!firmsReady)return;
  firmsButton.disabled=true;
  firmsButton.innerHTML='<span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>Loading FIRMS data';
  setFirmsStatus('Loading','warning');
  try{
   const mapBounds=map.getBounds(),params=new URLSearchParams({
    bbox:[mapBounds.getWest(),mapBounds.getSouth(),mapBounds.getEast(),mapBounds.getNorth()].map(value=>value.toFixed(5)).join(','),
    source:document.getElementById('firmsSource').value,
    days:document.getElementById('firmsDays').value
   });
   if(firmsDate.value)params.set('date',firmsDate.value);
   const response=await fetch(`/api/firms/hotspots?${params.toString()}`);
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||`FIRMS request failed (${response.status}).`);
   if(!Array.isArray(data.hotspots))throw new Error('FIRMS response did not contain hotspot records.');
   renderHotspotResults(data);
   setFirmsStatus('FIRMS connected','success');
  }catch(error){
   console.error('Unable to load FIRMS hotspots',error);
   firmsMessage.textContent=error.message||'Unable to load FIRMS observations.';
   setFirmsStatus('Data unavailable','danger');
  }finally{
   firmsButton.disabled=false;
   firmsButton.innerHTML='<i class="bi bi-cloud-download me-1"></i>Load hotspots for map area';
  }
 }
 async function checkFirmsService(){
  if(location.protocol==='file:'){
   firmsMessage.textContent='Open the site through the local server (http://127.0.0.1:8000) to query FIRMS.';
   setFirmsStatus('Server required','warning');
   osmMessage.textContent='Open the site through the local server (http://127.0.0.1:8000) to load OpenStreetMap features.';
   setOsmStatus('Server required','warning');
   return;
  }
  try{
   const response=await fetch('/api/health');
   const health=await response.json();
   if(!response.ok)throw new Error(health.error||'FIRMS service status could not be checked.');
   osmReady=true;
   osmButton.disabled=false;
   osmMessage.textContent='Server connected. Zoom to a city or industrial district, then load mapped features.';
   setOsmStatus('Ready','success');
   if(!health.firmsConfigured){
    firmsMessage.textContent='Server is running. Set FIRMS_MAP_KEY in its environment and restart the server to enable FIRMS data.';
    setFirmsStatus('Key required','warning');
    return;
   }
   firmsReady=true;
   firmsButton.disabled=false;
   firmsMessage.textContent='FIRMS service connected. Satellite detections are not confirmed industrial fires.';
   setFirmsStatus('FIRMS ready','success');
  }catch(error){
   console.error('Unable to check FIRMS service',error);
   firmsMessage.textContent='FIRMS server is unavailable. Satellite imagery and NASA map overlays can still be used.';
   setFirmsStatus('Offline','danger');
   osmMessage.textContent='Local server is unavailable. Start it to load mapped industrial features.';
   setOsmStatus('Offline','danger');
  }
 }
 function updateSiteTelemetry(){
  monitorSites.forEach(site=>{
   site.temperature=Number(Math.max(28,Math.min(125,site.temperature+randomBetween(-3.2,3.8,1))).toFixed(1));
   site.ambient=Number(Math.max(22,Math.min(42,site.ambient+randomBetween(-.7,.7,1))).toFixed(1));
   site.humidity=Math.max(20,Math.min(90,site.humidity+randomBetween(-4,4,0)));
   site.smoke=Math.max(0,Math.min(100,site.smoke+randomBetween(-5,7,0)));
   site.wind=Number(Math.max(.5,Math.min(35,site.wind+randomBetween(-1.5,1.5,1))).toFixed(1));
   site.status=siteCondition(site);site.updatedAt=Date.now();
   site.history.push(site.temperature);if(site.history.length>6)site.history.shift();
   const marker=markerBySite.get(site.id);marker.setStyle({fillColor:siteColor(site)});marker.setTooltipContent(`<strong>${esc(site.name)}</strong><br>${esc(site.id)} · ${site.temperature.toFixed(1)}°C`);
  });
  localStorage.setItem('fg_monitor_sites',JSON.stringify(monitorSites));
  renderSiteRows();
  const selected=monitorSites.find(s=>s.id===selectedSiteId);
  if(selected)renderSiteDetails(selected);
 }
 renderSiteRows();
 updateTimeLayers();
 checkFirmsService();
 const requestedSite=new URLSearchParams(location.search).get('site');
 const initialSite=monitorSites.find(site=>site.id===requestedSite)||monitorSites[0];
 if(initialSite)selectSite(initialSite.id,initialSite.id===requestedSite);
 window.setInterval(updateSiteTelemetry,15000);
 window.setTimeout(()=>map.invalidateSize(),100);
}
function bindCommon(){
 document.getElementById('menuBtn')?.addEventListener('click',()=>{document.getElementById('sidebar').classList.add('open');document.getElementById('backdrop').classList.add('show')});
 document.getElementById('backdrop')?.addEventListener('click',()=>{document.getElementById('sidebar').classList.remove('open');document.getElementById('backdrop').classList.remove('show')});
 document.getElementById('accountAction')?.addEventListener('click',event=>{if(sessionStorage.getItem('fg_active_email')){event.preventDefault();sessionStorage.removeItem('fg_active_email');sessionStorage.removeItem('fg_active_name');sessionStorage.removeItem('fg_active_role');location.href='login.html'}});
 const clock=document.getElementById('localClock');if(clock){const updateClock=()=>{clock.textContent=new Date().toLocaleString([], {dateStyle:'medium',timeStyle:'short'})};updateClock();window.setInterval(updateClock,30000)}
 applyDisplayPreferences();
 bindPageEvents(document.body.dataset.page);
}
function bindPageEvents(p){
 if(p==='report'){document.querySelector('input[name=date]').value=new Date().toISOString().slice(0,10);document.querySelector('input[name=time]').value=new Date().toTimeString().slice(0,5);document.getElementById('incidentForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const id='INC-'+(2050+incidents.length);const risk={Low:18,Moderate:36,High:54,Critical:78}[d.get('severity')];incidents.unshift({id,facility:d.get('facility'),location:d.get('location'),date:d.get('date'),time:d.get('time'),category:d.get('category'),severity:d.get('severity'),risk,status:'Active',reporter:d.get('reporter'),description:d.get('description')});saveIncidents();location.href='incident-history.html'});}
 if(p==='classification')document.getElementById('classForm').addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(e.currentTarget),temp=+d.get('temp'),context=d.get('context'),pattern=d.get('pattern'),evidence=d.get('evidence');
  let category='Other Thermal Source',confidence=55,reason='The available information is not specific enough for a strong match.';
  if(context==='Wildland or forest area'||(context==='Open agricultural land'&&(pattern==='Large continuous area'||pattern==='Multiple scattered hotspots'))){category='Wildfire';confidence=82;reason='The location and spread pattern are consistent with wildfire or uncontrolled land burning.'}
  else if(context==='Mining or quarry area'||(pattern==='Multiple scattered hotspots'&&context==='Open agricultural land')){category='Mining Activity';confidence=72;reason='The area type and hotspot distribution match common mining or earth-moving activity.'}
  else if(pattern==='Periodic flare or plume'||(context==='Fuel or storage area'&&evidence==='Known scheduled activity')){category='Gas Flare';confidence=78;reason='The periodic thermal pattern or scheduled operating context suggests a controlled flare.'}
  else if(context==='Industrial facility'||context==='Fuel or storage area'||temp>=80){category='Industrial Fire';confidence=temp>=80?88:74;reason='An elevated temperature in an industrial or fuel-storage setting suggests an industrial thermal incident.'}
  if(evidence==='Visible smoke or flame')confidence=Math.min(96,confidence+10);
  document.getElementById('classResult').innerHTML=`<div class="classification-result"><div class="d-flex align-items-start justify-content-between gap-3"><div><span class="small text-muted">Likely source</span><h2 class="h4 mt-1 mb-2">${category}</h2></div><div class="confidence-ring" style="--confidence:${confidence*3.6}deg"><strong>${confidence}%</strong></div></div><p class="text-muted mb-3">${reason}</p><div class="factor-grid"><div><span>Temperature</span><strong>${temp}°C</strong></div><div><span>Area type</span><strong>${esc(context)}</strong></div><div><span>Pattern</span><strong>${esc(pattern)}</strong></div></div><div class="d-flex flex-wrap gap-2 mt-4"><a class="btn btn-primary" href="risk-assessment.html">Continue to risk assessment</a><a class="btn btn-dark-subtle" href="report-incident.html">Register observation</a></div></div>`;
 });
 if(p==='risk')document.getElementById('riskForm').addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(e.currentTarget),score=Math.min(100,+d.get('temp')+(+d.get('proximity'))+(+d.get('spread'))+(+d.get('people')));
  const label=riskLabel(score),scheme={Critical:['var(--danger)','Immediate review','Notify response personnel and follow the emergency plan.'],High:['var(--warning)','Priority review','Isolate the area and escalate for site inspection.'],Moderate:['#3677a9','Monitor closely','Increase observation frequency and verify the source.'],Low:['var(--success)','Routine monitoring','Continue normal logging and confirm the status.']}[label];
  document.getElementById('riskResult').innerHTML=`<div class="w-100"><div class="risk-gauge mx-auto" style="--risk-angle:${score*3.6}deg"><span><strong class="fs-2">${score}</strong><small class="d-block text-muted">priority points</small></span></div><h2 class="h4 text-center mt-3" style="color:${scheme[0]}">${label} priority</h2><div class="priority-action mx-auto mt-3"><strong>${scheme[1]}</strong><div class="small text-muted mt-1">${scheme[2]}</div></div><div class="text-center mt-3"><a class="btn btn-primary" href="alert-centre.html">Open alert centre</a></div></div>`;
 });
 if(p==='monitoring')initFactoryMap();
 if(p==='history'){
  const controls=['historySearch','historyStatus','historySeverity','historyFrom','historyTo'];
  const applyFilters=()=>{
   const query=document.getElementById('historySearch').value.trim().toLowerCase();
   const status=document.getElementById('historyStatus').value;
   const severity=document.getElementById('historySeverity').value;
   const from=document.getElementById('historyFrom').value,to=document.getElementById('historyTo').value;
   const filtered=incidents.filter(i=>{
    const text=`${i.id} ${i.facility} ${i.location} ${i.category} ${i.severity} ${i.status} ${i.reporter} ${i.description}`.toLowerCase();
    return (!query||text.includes(query))&&(!status||i.status===status)&&(!severity||i.severity===severity)&&(!from||i.date>=from)&&(!to||i.date<=to);
   });
   document.getElementById('historyRows').innerHTML=incidentRowsHtml(filtered);
   document.getElementById('historyResultCount').textContent=`Showing ${filtered.length} of ${incidents.length} incident records`;
  };
  controls.forEach(id=>document.getElementById(id).addEventListener('input',applyFilters));
  document.getElementById('historyStatus').addEventListener('change',applyFilters);
  document.getElementById('historySeverity').addEventListener('change',applyFilters);
  document.getElementById('clearHistoryFilters').addEventListener('click',()=>{controls.forEach(id=>document.getElementById(id).value='');applyFilters()});
  document.getElementById('historyRows').addEventListener('change',e=>{const select=e.target.closest('.statusSelect');if(!select)return;const incident=incidents.find(i=>i.id===select.dataset.id);if(!incident)return;incident.status=select.value;saveIncidents();applyFilters()});
  applyFilters();
 }
 if(p==='alerts'){
  const acknowledge=id=>{const ids=acknowledgedAlertIds();ids.add(id);saveAcknowledgedAlertIds(ids);location.reload()};
  document.querySelectorAll('.acknowledge-one').forEach(button=>button.addEventListener('click',()=>acknowledge(button.dataset.ackId)));
  document.getElementById('ackAll')?.addEventListener('click',()=>{const ids=acknowledgedAlertIds();incidents.filter(i=>i.status!=='Resolved').forEach(i=>ids.add(i.id));saveAcknowledgedAlertIds(ids);location.reload()});
 }
 if(p==='facilities')document.getElementById('facilityForm').addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(e.currentTarget),temperature=randomBetween(35,68,1);
  const hub=industrialHubs.find(item=>item.area===d.get('location'))||industrialHubs[0];
  monitorSites.push({id:`SITE-${String(monitorSites.length+1).padStart(3,'0')}`,name:d.get('name').trim(),type:d.get('type').trim(),area:hub.area,city:hub.city,lat:randomBetween(hub.lat-.025,hub.lat+.025,5),lng:randomBetween(hub.lng-.025,hub.lng+.025,5),sensors:randomBetween(6,24,0),temperature,ambient:randomBetween(27,36,1),humidity:randomBetween(32,78,0),smoke:randomBetween(0,20,0),wind:randomBetween(2,18,1),status:'Normal',updatedAt:Date.now(),history:Array.from({length:6},()=>Number((temperature+Math.random()*4-2).toFixed(1)))});
  localStorage.setItem('fg_monitor_sites',JSON.stringify(monitorSites));location.href='live-monitoring.html';
 });
 if(p==='reports'){document.getElementById('exportCsv').addEventListener('click',()=>{const keys=['id','facility','location','date','time','category','severity','risk','status','reporter','description'];const csv=[keys.join(','),...incidents.map(i=>keys.map(k=>`"${String(i[k]??'').replace(/"/g,'""')}"`).join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='fireguard-incidents.csv';a.click();URL.revokeObjectURL(a.href)});document.getElementById('printReport').addEventListener('click',()=>window.print())}
 if(p==='settings'){
  const updatePrefs=()=>{const prefs={compact:document.getElementById('compactView').checked,reduceMotion:document.getElementById('reduceMotion').checked};localStorage.setItem('fg_display_preferences',JSON.stringify(prefs));applyDisplayPreferences()};
  document.getElementById('compactView').addEventListener('change',updatePrefs);
  document.getElementById('reduceMotion').addEventListener('change',updatePrefs);
  document.getElementById('backupData').onclick=()=>{const blob=new Blob([JSON.stringify({incidents,facilities,monitorSites},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='fireguard-data.json';a.click();URL.revokeObjectURL(a.href)};
  document.getElementById('restoreData').onclick=()=>document.getElementById('restoreFile').click();
  document.getElementById('restoreFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=()=>{try{const d=JSON.parse(r.result);if(!Array.isArray(d.incidents)||!Array.isArray(d.facilities)||(d.monitorSites&&!Array.isArray(d.monitorSites)))throw 0;localStorage.setItem('fg_incidents',JSON.stringify(d.incidents));localStorage.setItem('fg_facilities',JSON.stringify(d.facilities));if(d.monitorSites)localStorage.setItem('fg_monitor_sites',JSON.stringify(d.monitorSites));location.reload()}catch{alert('Invalid FIREGUARD backup file.')}};r.readAsText(f)};
  document.getElementById('resetData').onclick=()=>{if(confirm('Reset all local incidents, facilities and simulated monitoring sites?')){localStorage.removeItem('fg_incidents');localStorage.removeItem('fg_facilities');localStorage.removeItem('fg_monitor_sites');location.reload()}};
 }
}
document.addEventListener('DOMContentLoaded',initShell);
