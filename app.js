const app = document.querySelector('#app');
const DB_KEY = 'triply-db-v11';

const IMAGE = {
  tokyo:'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
  roma:'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
  'new-york':'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=1200&q=80',
  marrakech:'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1200&q=80',
  'rio-de-janeiro':'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80',
  reykjavik:'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=1200&q=80',
  parigi:'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
  barcellona:'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80',
  londra:'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
  seoul:'https://images.unsplash.com/photo-1538485399081-7c8ed3d32647?auto=format&fit=crop&w=1200&q=80',
  sydney:'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
  'citta-del-capo':'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80',
  venezia:'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=80',
  lisbona:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
  istanbul:'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
  amsterdam:'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80'
};

const suggested = [
  city('Tokyo','Giappone','Neon, templi antichi, ramen e quartieri futuristici.','🗼',IMAGE.tokyo,['Shibuya','Asakusa','Sushi']),
  city('Roma','Italia','Storia millenaria, arte, piazze vive e sapori iconici.','🏛️',IMAGE.roma,['Colosseo','Trastevere','Carbonara']),
  city('New York','USA','Energia, skyline, musei, parchi e quartieri leggendari.','🗽',IMAGE['new-york'],['Manhattan','Brooklyn','Bagel']),
  city('Marrakech','Marocco','Souk profumati, riad, giardini e tramonti nel deserto.','🕌',IMAGE.marrakech,['Medina','Majorelle','Tajine']),
  city('Rio de Janeiro','Brasile','Spiagge, samba, montagne verdi e panorami spettacolari.','🌴',IMAGE['rio-de-janeiro'],['Cristo Redentore','Ipanema','Samba']),
  city('Reykjavik','Islanda','Natura selvaggia, terme calde, aurora e paesaggi lunari.','❄️',IMAGE.reykjavik,['Blue Lagoon','Aurora','Skyr']),
  city('Parigi','Francia','Boulevard eleganti, musei immensi, pasticcerie e tramonti sulla Senna.','🗼',IMAGE.parigi,['Louvre','Montmartre','Croissant']),
  city('Barcellona','Spagna','Architettura creativa, mare, tapas e quartieri pieni di vita.','🎨',IMAGE.barcellona,['Sagrada Família','Gotico','Tapas']),
  city('Londra','Regno Unito','Parchi, mercati, musei gratuiti e quartieri dal carattere unico.','🎡',IMAGE.londra,['Camden','Westminster','Fish & Chips']),
  city('Seoul','Corea del Sud','Palazzi reali, street food, design, K-pop e notti luminose.','🏯',IMAGE.seoul,['Hongdae','Gyeongbokgung','Kimchi']),
  city('Sydney','Australia','Baie spettacolari, surf, natura urbana e atmosfera solare.','🌊',IMAGE.sydney,['Opera House','Bondi','Harbour']),
  city('Città del Capo','Sudafrica','Oceano, montagne, vigneti e panorami tra i più belli al mondo.','⛰️',IMAGE['citta-del-capo'],['Table Mountain','Bo-Kaap','Vigneti']),
  city('Venezia','Italia','Canali, palazzi storici, ponti e atmosfere romantiche sull’acqua.','🚤',IMAGE.venezia,['Canal Grande','Rialto','Cicchetti']),
  city('Lisbona','Portogallo','Miradouros, azulejos, tram gialli e tramonti sull’Atlantico.','🚋',IMAGE.lisbona,['Alfama','Belém','Pastéis']),
  city('Istanbul','Turchia','Moschee maestose, bazar, Bosforo e incontro tra Europa e Asia.','🕌',IMAGE.istanbul,['Santa Sofia','Bazar','Bosforo']),
  city('Amsterdam','Paesi Bassi','Canali, biciclette, musei e quartieri creativi.','🚲',IMAGE.amsterdam,['Rijksmuseum','Jordaan','Canali'])
];

const fallbackCountries = { paris:'Francia', parigi:'Francia', london:'Regno Unito', londra:'Regno Unito', barcelona:'Spagna', barcellona:'Spagna', madrid:'Spagna', berlin:'Germania', berlino:'Germania', amsterdam:'Paesi Bassi', lisbon:'Portogallo', lisbona:'Portogallo', vienna:'Austria', prague:'Repubblica Ceca', praga:'Repubblica Ceca', athens:'Grecia', atene:'Grecia', istanbul:'Turchia', dubai:'Emirati Arabi Uniti', singapore:'Singapore', bangkok:'Thailandia', sydney:'Australia', melbourne:'Australia', toronto:'Canada', montreal:'Canada', mexico:'Messico', 'mexico city':'Messico', cairo:'Egitto', cape:'Sudafrica', 'cape town':'Sudafrica', 'città del capo':'Sudafrica', seoul:'Corea del Sud', beijing:'Cina', shanghai:'Cina', 'hong kong':'Cina', 'buenos aires':'Argentina', lima:'Perù', cusco:'Perù', venice:'Italia', venezia:'Italia', florence:'Italia', firenze:'Italia', naples:'Italia', napoli:'Italia', milan:'Italia', milano:'Italia', roma:'Italia', tokyo:'Giappone', kyoto:'Giappone', osaka:'Giappone' };

const placeBook = {
  tokyo:['Santuario Meiji','Shibuya Crossing','Asakusa e tempio Sensō-ji','Tokyo Skytree','Ueno Park','Akihabara','Tsukiji Outer Market','teamLab Planets','Odaiba','Shinjuku Gyoen'],
  roma:['Colosseo','Foro Romano','Fontana di Trevi','Pantheon','Piazza Navona','Musei Vaticani','Basilica di San Pietro','Trastevere','Villa Borghese','Campo de’ Fiori'],
  'new-york':['Central Park','Times Square','Statua della Libertà','Ellis Island','Metropolitan Museum of Art','High Line','Brooklyn Bridge','DUMBO','Top of the Rock','Chelsea Market'],
  marrakech:['Jemaa el-Fna','Medina','Giardino Majorelle','Palazzo Bahia','Madrasa Ben Youssef','Souk Semmarine','Tombe Saadiane','Le Jardin Secret','Menara Gardens','Gueliz'],
  'rio-de-janeiro':['Cristo Redentore','Pan di Zucchero','Copacabana','Ipanema','Selarón Steps','Santa Teresa','Lapa','Museu do Amanhã','Giardino Botanico','Parque Lage'],
  reykjavik:['Hallgrímskirkja','Harpa Concert Hall','Sun Voyager','Laugavegur','Museo Nazionale d’Islanda','Perlan','Blue Lagoon','Golden Circle','Thingvellir','Geysir'],
  parigi:['Torre Eiffel','Museo del Louvre','Montmartre','Sacré-Cœur','Notre-Dame','Sainte-Chapelle','Musée d’Orsay','Le Marais','Giardini del Lussemburgo','Crociera sulla Senna'],
  barcellona:['Sagrada Família','Parc Güell','Casa Batlló','La Pedrera','Quartiere Gotico','La Rambla','Mercato della Boqueria','Barceloneta','Montjuïc','Palau de la Música Catalana'],
  londra:['Big Ben e Westminster','London Eye','British Museum','Tower Bridge','Torre di Londra','Camden Market','Hyde Park','Notting Hill','Tate Modern','Covent Garden'],
  seoul:['Gyeongbokgung','Bukchon Hanok Village','Myeongdong','N Seoul Tower','Hongdae','Insadong','Dongdaemun Design Plaza','Gwangjang Market','Changdeokgung','Cheonggyecheon'],
  sydney:['Sydney Opera House','Harbour Bridge','Bondi Beach','Royal Botanic Garden','The Rocks','Darling Harbour','Manly Beach','Taronga Zoo','Queen Victoria Building','Coogee Coastal Walk'],
  'citta-del-capo':['Table Mountain','V&A Waterfront','Bo-Kaap','Robben Island','Kirstenbosch Botanical Garden','Cape Point','Boulders Beach','Camps Bay','District Six Museum','Constantia Winelands'],
  venezia:['Piazza San Marco','Basilica di San Marco','Palazzo Ducale','Ponte di Rialto','Canal Grande','Gallerie dell’Accademia','Dorsoduro','Burano','Murano','Fondamenta della Misericordia'],
  lisbona:['Alfama','Castello di São Jorge','Torre di Belém','Monastero dos Jerónimos','Praça do Comércio','LX Factory','Miradouro da Senhora do Monte','Tram 28','Chiado','Time Out Market'],
  istanbul:['Santa Sofia','Moschea Blu','Palazzo Topkapi','Gran Bazar','Basilica Cisterna','Bazar delle Spezie','Torre di Galata','Bosforo','Süleymaniye','Balat'],
  amsterdam:['Rijksmuseum','Museo Van Gogh','Casa di Anna Frank','Jordaan','Vondelpark','Canal Ring','De Pijp','Albert Cuyp Market','A’DAM Lookout','NDSM Wharf']
};

function city(name,country,description,emoji,image,tags=[]){return {name,country,description,emoji,image,tags};}
function readDB(){return JSON.parse(localStorage.getItem(DB_KEY) || '{"user":null,"searches":[],"favorites":[],"itineraries":{},"images":{}}');}
function writeDB(data){localStorage.setItem(DB_KEY, JSON.stringify(data));}
function titleCase(str){return str.trim().split(/\s+/).map(w=>w[0]?.toUpperCase()+w.slice(1).toLowerCase()).join(' ');}
function slug(str){return String(str).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'') || 'city';}
function safe(str){return String(str ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[c]));}
function toast(msg){const t=document.querySelector('#toast-template').content.firstElementChild.cloneNode(true);t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2400);}
function payload(d){return JSON.stringify(d).replace(/'/g,'&#39;');}

function renderSplash(){
  app.innerHTML = `<section class="screen splash" role="button" tabindex="0" aria-label="Entra in TRIPLY"><div class="plane">✈️</div><div class="floating-title"><div class="logo">TRIPLY</div><div class="tagline">clicca ovunque e parti verso la prossima avventura</div></div><div class="tap">Tocca per iniziare</div></section>`;
  const s=app.querySelector('.splash'); const go=()=> renderAuth(); s.addEventListener('click',go); s.addEventListener('keydown',e=>{if(e.key==='Enter')go();});
}
function renderAuth(){
  const db=readDB();
  app.innerHTML=`<section class="screen auth"><form class="panel" id="authForm"><div class="brand">TRIPLY</div><h1>Prima tappa: conosciamoci.</h1><p>Inserisci nome ed email: li salverò solo nel database locale del tuo dispositivo.</p><label class="field"><span>Nome</span><input required name="name" value="${safe(db.user?.name||'')}" placeholder="Es. Giulia"></label><label class="field"><span>Email</span><input required type="email" name="email" value="${safe(db.user?.email||'')}" placeholder="nome@email.com"></label><button class="primary" type="submit">Entra in TRIPLY</button></form></section>`;
  document.querySelector('#authForm').addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.target);const data=readDB();data.user={name:fd.get('name').trim(),email:fd.get('email').trim()};writeDB(data);renderHome();});
}
function header(){const db=readDB();return `<nav class="topbar"><button class="brand" onclick="renderHome()">TRIPLY</button><div class="actions"><button class="ghost" onclick="renderHome()">Home</button><button class="ghost" onclick="showSaved()">Salvati</button><button class="secondary" onclick="renderAuth()">${safe(db.user?.name||'Profilo')}</button></div></nav>`;}
function homeDestinations(){
  const db=readDB();
  const searches=[...(db.searches || [])].sort((a,b)=>Number(b.searchedAt||0)-Number(a.searchedAt||0));
  return dedupeDestinations([...searches, ...suggested]).slice(0,60);
}
function renderHome(list=null){
  const shown=list || homeDestinations();
  app.innerHTML=`<section class="screen home">${header()}<div class="hero"><h1>Dove vuoi svegliarti domani?</h1><p>Cerca una città o un paese reale, scopri cosa vedere e crea un itinerario con luoghi specifici, durata e date del viaggio.</p></div><form class="search" id="searchForm"><input name="q" placeholder="Cerca città o paesi reali: Kyoto, Lima, Oslo, Italia..." autocomplete="off"><button class="primary" id="searchBtn">Cerca meta</button></form><div id="searchFeedback" class="search-feedback" aria-live="polite"></div><div class="grid" id="cards">${shown.map(cardHTML).join('')}</div></section>`;
  document.querySelector('#searchForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const q=new FormData(e.target).get('q').trim();
    if(!q)return;
    const feedback=document.querySelector('#searchFeedback');
    const btn=document.querySelector('#searchBtn');
    feedback.className='search-feedback loading';
    feedback.textContent='Controllo se la meta esiste davvero...';
    btn.disabled=true;
    btn.textContent='Cerco...';
    try{
      const items=await validateDestinations(q);
      if(!items.length){
        feedback.className='search-feedback error';
        feedback.textContent=`Nessun risultato geografico reale trovato per "${q}". Controlla accenti, lingua o aggiungi il paese, per esempio "San Casciano Italia".`;
        toast('Meta non trovata');
        return;
      }
      const data=readDB();
      const now=Date.now();
      const searchedItems=items.map((item,index)=>({...item, searchedAt: now-index}));
      // Le mete appena cercate vengono messe davanti e, se erano già presenti, vengono spostate in cima.
      data.searches=dedupeDestinations([...searchedItems, ...(data.searches||[])]).slice(0,80);
      writeDB(data);
      renderHome();
      searchedItems.slice(0,12).forEach(item=>hydrateCityImage(item,true));
      toast(items.length===1?'Meta reale trovata':'Risultati reali trovati');
    }catch(err){
      console.warn('Verifica meta non riuscita', err);
      feedback.className='search-feedback error';
      feedback.textContent='Non riesco a verificare questa meta online. Per evitare città inventate, riprova quando la connessione è disponibile.';
      toast('Verifica non disponibile');
    }finally{
      btn.disabled=false;
      btn.textContent='Cerca meta';
    }
  });
}
function cardHTML(d){return `<button class="card" onclick='renderDestination(${payload(d)})'><div class="card-art image-card" style="background-image:linear-gradient(180deg,rgba(16,24,40,.05),rgba(16,24,40,.62)),url('${safe(makeImage(d))}')"><span class="city-emoji">${safe(d.emoji)}</span><b>${safe(d.name)}</b></div><div class="card-body"><h3>${safe(d.name)}</h3><div class="meta">${safe(d.country)}</div><p>${safe(d.description)}</p><div class="chips">${d.tags.map(t=>`<span class="chip">${safe(t)}</span>`).join('')}</div></div></button>`;}

function staticImageFor(name){return IMAGE[slug(name)] || null;}
function imageFallback(name){
  const label = encodeURIComponent(String(name || 'Triply'));
  return `https://placehold.co/1200x800/1d4ed8/ffffff?text=${label}`;
}
function imageKey(d){
  const country = extractCountry(d.country || d.displayName || '');
  return `${slug(d.name)}__${slug(country)}`;
}
function makeImage(d){
  const db=readDB();
  return staticImageFor(d.name) || db.images?.[imageKey(d)] || db.images?.[slug(d.name)] || d.image || imageFallback(d.name);
}

function isKnownDestination(query){
  const key=slug(query);
  const data=readDB();
  return suggested.find(x=>slug(x.name)===key)
    || (data.searches||[]).find(x=>slug(x.name)===key)
    || (data.favorites||[]).find(x=>slug(x.name)===key);
}

function extractCountry(text){
  const parts = String(text || '').split(',').map(x=>x.trim()).filter(Boolean);
  return parts.length ? parts[parts.length-1] : String(text || 'Mondo').trim();
}
function destinationKey(d){
  // Chiave volutamente stabile: evita duplicati dello stesso luogo restituiti da API diverse
  // con coordinate leggermente diverse o con regione scritta in modo diverso.
  const country = extractCountry(d.country || d.displayName || 'Mondo');
  return `${slug(d.name)}|${slug(country)}`;
}
function distanceKm(a,b){
  const alat=Number(a.lat), alon=Number(a.lon), blat=Number(b.lat), blon=Number(b.lon);
  if(![alat,alon,blat,blon].every(Number.isFinite)) return Infinity;
  const R=6371, dLat=(blat-alat)*Math.PI/180, dLon=(blon-alon)*Math.PI/180;
  const x=Math.sin(dLat/2)**2 + Math.cos(alat*Math.PI/180)*Math.cos(blat*Math.PI/180)*Math.sin(dLon/2)**2;
  return 2*R*Math.asin(Math.sqrt(x));
}
function dedupeDestinations(items){
  // Mantiene l'ordine ricevuto: fondamentale per mettere per prime le mete appena cercate.
  // Prima la funzione ordinava per importance e quindi una meta suggerita poteva tornare sopra
  // alla città appena cercata.
  const unique=[];
  for(const item of items.filter(Boolean)){
    const same = unique.some(u => destinationKey(u)===destinationKey(item) || (slug(u.name)===slug(item.name) && distanceKm(u,item) < 20));
    if(!same) unique.push(item);
  }
  return unique;
}

function isLikelyGeoPlace(result){
  const cls = String(result.class || result.osmClass || '').toLowerCase();
  const type = String(result.type || result.osmType || '').toLowerCase();
  const address = result.address || {};
  const accepted = new Set([
    'city','town','village','hamlet','municipality','locality','suburb','quarter','neighbourhood','borough',
    'district','county','province','state','region','administrative','country','island','archipelago','islet'
  ]);
  if (accepted.has(type)) return true;
  if (cls === 'boundary' && (type === 'administrative' || type === 'political')) return true;
  if (address.city || address.town || address.village || address.hamlet || address.locality || address.municipality || address.country) return true;
  return false;
}

function destinationFromGeoResult(result, originalQuery){
  if(!isLikelyGeoPlace(result)) return null;
  const address=result.address || {};
  const type=String(result.type || '').toLowerCase();
  const namedetails=result.namedetails || {};
  const realName = result.name || namedetails['name:it'] || namedetails.name || address.city || address.town || address.village || address.hamlet || address.municipality || address.locality || address.county || address.state || address.country || titleCase(originalQuery);
  if(!realName || realName.length < 2) return null;
  const isCountry = type === 'country' || (address.country && slug(realName) === slug(address.country));
  const region = address.state || address.region || address.county || address.province || '';
  const country = isCountry ? (address.country || realName) : [region, address.country].filter(Boolean).join(', ') || 'Mondo';
  const emoji = isCountry ? '🌍' : ['🌆','🏖️','⛰️','🌉','🏰','🚲','🧭','🌅'][Math.abs([...realName].reduce((a,c)=>a+c.charCodeAt(0),0))%8];
  const label = isCountry ? 'un paese reale' : 'una città/località reale';
  const d = city(realName,country,`${realName} è ${label} verificata con database geografici reali. Puoi aprire la scheda, vedere cosa visitare e creare un itinerario con date e durata.`,emoji,makeImage({name:realName}),['Meta verificata','Risultato reale','Itinerario']);
  d.lat = Number(result.lat);
  d.lon = Number(result.lon);
  d.osmType = type;
  d.osmClass = result.class || '';
  d.displayName = result.display_name || result.displayName || realName;
  d.importance = Number(result.importance || 0);
  return d;
}

function destinationFromPhoton(feature, originalQuery){
  const p=feature.properties || {};
  const coords=feature.geometry?.coordinates || [];
  const osmValue=String(p.osm_value || p.type || '').toLowerCase();
  const accepted=['city','town','village','hamlet','municipality','locality','suburb','neighbourhood','quarter','district','county','state','country','island'];
  if(!accepted.includes(osmValue) && !p.country) return null;
  const realName=p.name || titleCase(originalQuery);
  if(!realName || realName.length<2) return null;
  const country=[p.state,p.country].filter(Boolean).join(', ') || p.country || 'Mondo';
  const d=city(realName,country,`${realName} è una località trovata tramite indice OpenStreetMap. TRIPLY non crea risultati se non esiste una corrispondenza geografica reale.`, '📍', makeImage({name:realName}), ['Meta verificata','OpenStreetMap','Itinerario']);
  d.lat=Number(coords[1]); d.lon=Number(coords[0]); d.osmType=osmValue; d.osmClass='place'; d.displayName=[realName,p.state,p.country].filter(Boolean).join(', '); d.importance=0.1;
  return d;
}

function destinationFromCountry(c){
  const name=c.translations?.ita?.common || c.name?.common;
  if(!name) return null;
  const latlng=c.latlng || [];
  const d=city(name,name,`${name} è un paese reale verificato tramite database dei paesi. Puoi usarlo come destinazione generale o cercare una città specifica al suo interno.`, '🌍', makeImage({name}), ['Paese reale','Verificato','Itinerario']);
  d.lat=Number(latlng[0]); d.lon=Number(latlng[1]); d.osmType='country'; d.osmClass='boundary'; d.displayName=name; d.importance=1;
  return d;
}

function sortGeoResults(items, query){
  const q=slug(query);
  return items.sort((a,b)=>{
    const an=slug(a.name), bn=slug(b.name);
    const exactA=an===q?1:0, exactB=bn===q?1:0;
    const startsA=an.startsWith(q)?1:0, startsB=bn.startsWith(q)?1:0;
    const popA=Number(a.importance||0), popB=Number(b.importance||0);
    return (exactB-exactA) || (startsB-startsA) || (popB-popA) || an.localeCompare(bn);
  });
}

async function fetchNominatim(query, extra=''){
  const base='https://nominatim.openstreetmap.org/search';
  const params=new URLSearchParams({
    format:'jsonv2', addressdetails:'1', namedetails:'1', extratags:'1', dedupe:'0', limit:'50', 'accept-language':'it,en', q:query
  });
  if(extra) params.set('featureType', extra);
  const res=await fetch(`${base}?${params.toString()}`,{headers:{'Accept':'application/json'}});
  if(!res.ok) throw new Error('Errore Nominatim');
  return await res.json();
}

async function fetchPhoton(query){
  const res=await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=50&lang=it`,{headers:{'Accept':'application/json'}});
  if(!res.ok) throw new Error('Errore Photon');
  const data=await res.json();
  return Array.isArray(data.features) ? data.features : [];
}

async function fetchCountries(query){
  try{
    const res=await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}?fullText=false`,{headers:{'Accept':'application/json'}});
    if(!res.ok) return [];
    const data=await res.json();
    return Array.isArray(data) ? data : [];
  }catch(err){ return []; }
}

async function validateDestinations(query){
  const cleaned=query.trim().replace(/\s+/g,' ');
  const known=isKnownDestination(cleaned);
  if(known) return [known];
  const collected=[];
  const addMany=(arr)=>{ arr.filter(Boolean).forEach(x=>collected.push(x)); };

  const errors=[];
  const tasks=[
    fetchNominatim(cleaned).then(rows=>addMany(rows.map(r=>destinationFromGeoResult(r, cleaned)))).catch(e=>errors.push(e)),
    fetchNominatim(cleaned,'city').then(rows=>addMany(rows.map(r=>destinationFromGeoResult(r, cleaned)))).catch(e=>errors.push(e)),
    fetchNominatim(cleaned,'country').then(rows=>addMany(rows.map(r=>destinationFromGeoResult(r, cleaned)))).catch(e=>errors.push(e)),
    fetchPhoton(cleaned).then(rows=>addMany(rows.map(r=>destinationFromPhoton(r, cleaned)))).catch(e=>errors.push(e)),
    fetchCountries(cleaned).then(rows=>addMany(rows.map(destinationFromCountry))).catch(e=>errors.push(e))
  ];
  await Promise.allSettled(tasks);

  const unique=dedupeDestinations(sortGeoResults(collected, cleaned))
    .filter(item=>item.name && item.country)
    .slice(0,30);

  if(!unique.length && errors.length >= tasks.length) throw errors[0];
  return unique;
}

async function validateDestination(query){
  const items=await validateDestinations(query);
  return items[0] || null;
}
async function hydrateCityImage(d, rerender=false){
  const key=imageKey(d);
  const legacyKey=slug(d.name);
  const db=readDB();
  const existing=staticImageFor(d.name) || db.images?.[key] || db.images?.[legacyKey];
  if(existing){ d.image=existing; return existing; }

  const saveImage=(img)=>{
    if(!img) return null;
    const fresh=readDB();
    fresh.images=fresh.images||{};
    fresh.images[key]=img;
    fresh.images[legacyKey]=img;
    const update=x=>destinationKey(x)===destinationKey(d) || slug(x.name)===slug(d.name) ? {...x,image:img} : x;
    fresh.searches=(fresh.searches||[]).map(update);
    fresh.favorites=(fresh.favorites||[]).map(update);
    writeDB(fresh);
    d.image=img;
    if(rerender){
      renderHome();
    }
    return img;
  };

  // 1) Wikimedia Commons: cerca foto geolocalizzate vicino alle coordinate reali della meta.
  if(Number.isFinite(Number(d.lat)) && Number.isFinite(Number(d.lon))){
    try{
      const params=new URLSearchParams({
        origin:'*', action:'query', format:'json', generator:'geosearch',
        ggscoord:`${d.lat}|${d.lon}`, ggsradius:'10000', ggslimit:'20',
        prop:'pageimages|info', piprop:'original|thumbnail', pithumbsize:'1200', inprop:'url'
      });
      const res=await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
      if(res.ok){
        const data=await res.json();
        const pages=Object.values(data?.query?.pages || {});
        const imgPage=pages.find(p=>p.original?.source || p.thumbnail?.source);
        const img=imgPage?.original?.source || imgPage?.thumbnail?.source;
        if(img) return saveImage(img);
      }
    }catch(err){ console.warn('Foto Wikimedia Commons non disponibile', err); }
  }

  // 2) Wikipedia: cerca la pagina con nome + paese, poi usa thumbnail/originalimage.
  const candidates=[
    `${d.name} ${extractCountry(d.country)}`,
    d.displayName,
    d.name,
    `${d.name} città`,
    `${d.name} turismo`
  ].filter(Boolean);
  for(const title of candidates){
    try{
      const res=await fetch(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
      if(!res.ok) continue;
      const data=await res.json();
      const img=data?.originalimage?.source || data?.thumbnail?.source;
      if(img) return saveImage(img);
    }catch(err){ console.warn('Immagine Wikipedia non disponibile', err); }
  }

  // 3) Fallback visibile: non è una foto, ma evita card vuote quando non esistono immagini libere online.
  return saveImage(imageFallback(d.name));
}

function makeDestination(query){
  const name=titleCase(query); const key=query.toLowerCase(); const country=fallbackCountries[key]||fallbackCountries[key.split(' ')[0]]||'Mondo';
  const emoji=['🌆','🏖️','⛰️','🌉','🏰','🚲','🧭','🌅'][Math.abs([...name].reduce((a,c)=>a+c.charCodeAt(0),0))%8];
  return city(name,country,`${name} è una destinazione da esplorare tra quartieri caratteristici, cucina locale, punti panoramici e luoghi culturali.`,emoji,makeImage({name}),['Centro storico','Cibo locale','Panorami']);
}
function renderDestination(d){
  hydrateCityImage(d,false);
  const info=buildInfo(d); const fav=readDB().favorites.some(x=>x.name===d.name);
  app.innerHTML=`<section class="screen destination">${header()}<div class="destination-hero" style="background-image:linear-gradient(135deg,rgba(16,24,40,.72),rgba(124,58,237,.72)),url('${safe(makeImage(d))}')"><div class="big-emoji">${safe(d.emoji)}</div><h1>${safe(d.name)}</h1><p>${safe(d.country)} · ${safe(d.description)}</p><div class="actions"><button class="primary" onclick='toggleFav(${payload(d)})'>${fav?'★ Nei preferiti':'☆ Salva preferito'}</button><button class="ghost" onclick="renderHome()">Torna alla home</button></div></div>${section('Attrazioni principali',info.attractions)}${section('Cultura',info.culture)}${section('Cibo tipico',info.food)}${section('Periodo migliore',info.best)}${section('Consigli pratici',info.tips)}<div class="ask"><h2>Vuoi un itinerario?</h2><p>Scegli durata e date: l’itinerario includerà luoghi specifici da visitare.</p><button class="primary" onclick='renderTripRequest(${payload(d)})'>Sì, crea itinerario</button></div></section>`;
}
function section(title,items){return `<div class="section"><h2>${title}</h2>${Array.isArray(items)?`<ul class="list">${items.map(i=>`<li>${safe(i)}</li>`).join('')}</ul>`:`<p>${safe(items)}</p>`}</div>`;}
function getPlaces(d){return placeBook[slug(d.name)] || [`Centro storico di ${d.name}`,`Piazza principale di ${d.name}`,`Mercato locale di ${d.name}`,`Museo civico o museo principale`,`Quartiere panoramico`,`Parco urbano principale`,`Lungofiume o lungomare`,`Zona dei ristoranti tradizionali`,`Belvedere cittadino`,`Via dello shopping locale`];}
function climateBestPeriod(d){
  const country=(d.country||'').toLowerCase();
  const name=(d.name||'').toLowerCase();
  const lat=Number(d.lat);
  const south=Number.isFinite(lat) && lat < -10;
  const tropical=Number.isFinite(lat) && Math.abs(lat) <= 23.5;
  const northernCold=['islanda','norvegia','svezia','finlandia','canada','alaska','groenlandia'].some(x=>country.includes(x)||name.includes(x));
  const mediterranean=['italia','spagna','grecia','portogallo','turchia','marocco','croazia','malta'].some(x=>country.includes(x));
  const desert=['emirati','qatar','oman','arabia','egitto','marocco','giordania'].some(x=>country.includes(x)||name.includes('dubai')||name.includes('marrakech'));
  const monsoon=['thailandia','vietnam','india','sri lanka','cambogia','laos','filippine','indonesia'].some(x=>country.includes(x));
  const eastAsia=['giappone','corea del sud','cina'].some(x=>country.includes(x));
  const southernAfrica=['sudafrica','namibia','botswana'].some(x=>country.includes(x));
  const oceania=['australia','nuova zelanda'].some(x=>country.includes(x));
  if(name.includes('reykjavik')||northernCold) return 'Il periodo migliore è da giugno ad agosto per giornate lunghe e temperature più miti. Per l’aurora boreale scegli settembre-marzo, accettando freddo e meno ore di luce.';
  if(desert) return 'Il periodo migliore è da novembre a marzo: il caldo è più gestibile e le visite all’aperto sono più piacevoli. Evita l’estate piena se vuoi camminare molto.';
  if(monsoon) return 'Il periodo migliore è di solito nella stagione secca, tra novembre e febbraio. Nei mesi monsonici piove di più, quindi programma attività flessibili.';
  if(eastAsia) return 'Il periodo migliore è primavera, soprattutto marzo-maggio, oppure autunno, settembre-novembre: clima piacevole, fioriture o foliage e meno caldo umido rispetto all’estate.';
  if(southernAfrica || name.includes('città del capo')) return 'Il periodo migliore è tra ottobre e aprile per clima più soleggiato; per vigneti e paesaggi verdi valuta anche primavera e inizio autunno.';
  if(oceania || south) return 'Essendo nell’emisfero sud, i mesi migliori sono spesso primavera e autunno locali, quindi settembre-novembre e marzo-maggio. L’estate australe è ideale per mare ma più affollata.';
  if(mediterranean) return 'Il periodo migliore è aprile-giugno e settembre-ottobre: clima gradevole, giornate lunghe e meno folla rispetto ad agosto. Per mare e vita serale va bene anche l’estate, ma con caldo e prezzi più alti.';
  if(tropical) return 'Il periodo migliore dipende dalla stagione secca locale: in generale scegli i mesi meno piovosi e controlla le piogge prima di partire, perché vicino ai tropici il clima cambia molto tra costa, altitudine e stagione.';
  return 'Il periodo migliore è primavera o autunno, quando le temperature sono più equilibrate e la città è più facile da visitare a piedi. Per una scelta precisa controlla sempre clima locale, altitudine ed eventi della zona.';
}
function buildInfo(d){const p=getPlaces(d);return {attractions:p.slice(0,6),culture:`A ${d.name} alterna le visite più famose a momenti lenti: ${p[0]}, ${p[1]} e quartieri vissuti raccontano spesso la parte più autentica della città.`,food:[`Assaggia un piatto tipico in zona ${p[7] || 'centrale'}`,`Scegli un mercato alimentare come ${p[2]}`,`Prenota una cena in una zona frequentata dai residenti`],best:climateBestPeriod(d),tips:[`Salva su mappa ${p[0]}, ${p[1]} e ${p[2]} prima di partire`,`Scarica una mappa offline prima di uscire`,`Tieni una copia digitale dei documenti`,`Salva questo itinerario per consultarlo offline`]};}
function renderTripRequest(d){
  const today = new Date().toISOString().slice(0,10);
  app.innerHTML=`<section class="screen destination">${header()}<div class="panel wide"><h1>Organizza ${safe(d.name)}</h1><p>Scegli per quanto tempo vuoi viaggiare e da quando a quando. TRIPLY creerà un itinerario con luoghi reali o coerenti con la città.</p><form id="tripForm" class="trip-form"><label class="field"><span>Quanti giorni?</span><input required min="1" max="21" value="3" type="number" name="days"></label><label class="field"><span>Da quando?</span><input required type="date" name="start" value="${today}"></label><label class="field"><span>A quando?</span><input required type="date" name="end" value="${today}"></label><div class="actions"><button class="primary" type="submit">Genera itinerario</button><button class="ghost" type="button" onclick='renderDestination(${payload(d)})'>Indietro</button></div></form></div></section>`;
  const form=document.querySelector('#tripForm');
  const syncDays=()=>{const start=new Date(form.start.value);const days=Number(form.days.value||1);if(form.start.value && days>0){const end=new Date(start);end.setDate(start.getDate()+days-1);form.end.value=end.toISOString().slice(0,10);}};
  form.days.addEventListener('input',syncDays); form.start.addEventListener('change',syncDays); syncDays();
  form.end.addEventListener('change',()=>{if(form.start.value && form.end.value){const ms=new Date(form.end.value)-new Date(form.start.value);const days=Math.max(1,Math.round(ms/86400000)+1);form.days.value=days;}});
  form.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.target);const trip={days:Number(fd.get('days')),start:fd.get('start'),end:fd.get('end')};if(new Date(trip.end)<new Date(trip.start)){toast('La data finale deve essere dopo quella iniziale');return;}renderItinerary(d,trip);});
}
function renderItinerary(d,trip={days:3,start:'',end:''}){
  const it=makeItinerary(d,trip); const data=readDB(); data.itineraries[d.name]={destination:d,trip,it}; writeDB(data);
  app.innerHTML=`<section class="screen destination">${header()}<div class="destination-hero" style="background-image:linear-gradient(135deg,rgba(16,24,40,.72),rgba(124,58,237,.72)),url('${safe(makeImage(d))}')"><h1>Itinerario: ${safe(d.name)}</h1><p>${safe(trip.days)} giorni${trip.start?` · dal ${formatDate(trip.start)} al ${formatDate(trip.end)}`:''}</p></div><div class="itinerary">${it.map(day=>`<article class="day"><h3>${safe(day.day)}</h3><p><b>Mattina:</b> ${safe(day.morning)}</p><p><b>Pomeriggio:</b> ${safe(day.afternoon)}</p><p><b>Sera:</b> ${safe(day.evening)}</p></article>`).join('')}</div><div class="ask"><b>Itinerario salvato nel database locale.</b><div class="actions"><button class="primary" onclick='renderTripRequest(${payload(d)})'>Modifica durata/date</button><button class="ghost" onclick='renderDestination(${payload(d)})'>Torna alla meta</button><button class="ghost" onclick="renderHome()">Home</button></div></div></section>`;
  toast('Itinerario salvato offline');
}
function formatDate(iso){return new Date(iso+'T00:00:00').toLocaleDateString('it-IT',{day:'2-digit',month:'long',year:'numeric'});}
function makeItinerary(d,trip){
  const p=getPlaces(d); const max=Math.max(1,Math.min(21,Number(trip.days)||3));
  return Array.from({length:max},(_,i)=>{const a=p[(i*3)%p.length], b=p[(i*3+1)%p.length], c=p[(i*3+2)%p.length], extra=p[(i*3+3)%p.length];const date=trip.start?new Date(new Date(trip.start).getTime()+i*86400000).toISOString().slice(0,10):'';return {day:`Giorno ${i+1}${date?' · '+formatDate(date):''}`,morning:`Inizia da ${a}, poi raggiungi ${b} con una passeggiata tranquilla e qualche sosta fotografica.`,afternoon:`Dopo pranzo visita ${c}. Se hai tempo, aggiungi ${extra} per completare la zona senza correre.`,evening:`Cena vicino a ${b} o in un quartiere centrale; chiudi la giornata con una passeggiata serale verso ${a}.`};});
}
function toggleFav(d){const data=readDB();const exists=data.favorites.some(x=>x.name===d.name);data.favorites=exists?data.favorites.filter(x=>x.name!==d.name):[d,...data.favorites];writeDB(data);renderDestination(d);toast(exists?'Rimosso dai preferiti':'Salvato nei preferiti');}
function showSaved(){const db=readDB();const list=[...db.favorites,...db.searches.filter(s=>!db.favorites.some(f=>f.name===s.name))];renderHome(list.length?list:suggested);toast(list.length?'Mete salvate e cercate':'Nessuna meta salvata ancora');}
if ('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(console.warn));
window.renderHome=renderHome; window.renderAuth=renderAuth; window.renderDestination=renderDestination; window.renderItinerary=renderItinerary; window.renderTripRequest=renderTripRequest; window.toggleFav=toggleFav; window.showSaved=showSaved;
renderSplash();
