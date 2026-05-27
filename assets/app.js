/* RemitPK v2.1 | Yasir Ispawoo | github.com/ispawoo */
(function(){
'use strict';

/* ── READ DATA FROM window.RPK (set inline in index.php) ── */
var RPK   = window.RPK || {};
var RATES = RPK.rates  || {};
var AFF   = RPK.aff    || {};
var IMG   = RPK.imgUrl || '';
var curPage = RPK.page || 'home';
var selCur  = (RPK.custom && RPK.custom.defaultCurrency) || 'GBP';

/* ── C() — read customizer value with fallback ─────────── */
function C(k,fb){
  var v = window.RPK && window.RPK.custom ? window.RPK.custom[k] : undefined;
  return (v !== undefined && v !== null && v !== '') ? v : fb;
}

/* ── PROVIDERS ─────────────────────────────────────────── */
var PROVS = [
  {k:'wise',         n:'Wise',          lt:'W',  bg:'#1D9E75',cl:'#fff',img:'wise.svg',
   score:9.2,type:'Online Transfer',
   scores:{rate:9.8,fee:9.0,speed:9.5,ease:9.2,support:8.0},
   pros:['Best exchange rates — true mid-market','Transparent fees upfront','Fast — often instant','All major Pakistani banks supported'],
   cons:['No cash pickup in Pakistan','First-time verification 1-2 days','No Urdu support'],
   desc:'Wise offers the best exchange rates using the real mid-market rate with a small transparent fee.',
   detail:'Wise uses a peer-to-peer model — your GBP stays in the UK while equivalent PKR is sent in Pakistan. No SWIFT fees, no correspondent bank charges. Transfers typically arrive within minutes.',
   featText:'On a £500 transfer, Wise saves you approximately £23 compared to Western Union.',
   bestFor:'UK, UAE, Saudi, USA, Canada → Pakistan bank transfers',
   minTransfer:'No minimum',maxTransfer:'£1,000,000+',deliveryTime:'Instant – 2 hours',method:'Bank account only'},
  {k:'worldremit',   n:'WorldRemit',    lt:'WR', bg:'#E8403D',cl:'#fff',img:'worldremit.svg',
   score:8.5,type:'Online Transfer',
   scores:{rate:8.2,fee:8.8,speed:8.5,ease:9.0,support:8.0},
   pros:['Low flat fee (£2.99)','Fast bank transfers','Cash pickup available','Airtime top-up available'],
   cons:['Rate slightly below mid-market','Lower limits than Wise'],
   desc:'WorldRemit offers fast, affordable transfers with multiple delivery options including cash pickup.',
   detail:'WorldRemit charges a low flat fee and offers bank deposit, cash pickup, and mobile airtime top-up. Popular among Pakistan diaspora in the UK.',
   featText:'WorldRemit charges just £2.99 flat fee — one of the lowest in the market.',
   bestFor:'UK, Ireland → Pakistan — all delivery methods',
   minTransfer:'£1',maxTransfer:'£9,000/day',deliveryTime:'Within minutes',method:'Bank, Cash pickup, Airtime'},
  {k:'remitly',      n:'Remitly',       lt:'R',  bg:'#003087',cl:'#fff',img:'remitly.svg',
   score:8.7,type:'Online Transfer',
   scores:{rate:8.5,fee:9.2,speed:8.8,ease:9.0,support:8.5},
   pros:['Zero fee on first transfer','Economy option for best rates','Easy-to-use app','Good customer support'],
   cons:['Economy transfers take 3-5 days','Lower limits for new users'],
   desc:'Remitly offers Economy (best rate) and Express (fastest) options with zero fee for first-time users.',
   detail:'Choose Economy for the best exchange rate (3-5 days) or Express for instant delivery. New users get their first transfer fee-free.',
   featText:'New users get their first transfer completely fee-free.',
   bestFor:'USA, Canada, UK → Pakistan first-time senders',
   minTransfer:'$1/£1',maxTransfer:'$2,999/transfer',deliveryTime:'Minutes (Express) or 3-5 days (Economy)',method:'Bank account only'},
  {k:'westernunion', n:'Western Union', lt:'WU', bg:'#FFDD00',cl:'#333',img:'wu.svg',
   score:7.2,type:'Online & Agent',
   scores:{rate:6.5,fee:6.8,speed:8.0,ease:7.5,support:7.8},
   pros:['10,000+ cash pickup locations in Pakistan','No bank account needed','Same-day cash delivery'],
   cons:['Highest fees in market','Exchange rate includes 2-4% markup','Not competitive for bank transfers'],
   desc:'Western Union has the largest cash pickup network in Pakistan — ideal when recipients need physical cash.',
   detail:'10,000+ agent locations across Pakistan mean anyone can receive cash without a bank account. However fees are high for bank-to-bank transfers.',
   featText:'10,000+ cash pickup locations — the only option when a bank account is not available.',
   bestFor:'Cash pickup to Pakistan — recipients without bank accounts',
   minTransfer:'No minimum',maxTransfer:'Varies',deliveryTime:'Minutes (cash) or 1-2 days (bank)',method:'Cash pickup, Bank, Mobile wallet'},
];

/* ── CORRIDORS ─────────────────────────────────────────── */
var CORS = [
  {f:'🇬🇧',t:'UK → Pakistan',     c:'GBP',v:'£560M+ monthly',  p:5},
  {f:'🇦🇪',t:'UAE → Pakistan',    c:'AED',v:'$720M+ monthly',  p:4},
  {f:'🇸🇦',t:'Saudi → Pakistan',  c:'SAR',v:'$820M+ monthly',  p:5},
  {f:'🇺🇸',t:'USA → Pakistan',    c:'USD',v:'$300M+ monthly',  p:6},
  {f:'🇨🇦',t:'Canada → Pakistan', c:'CAD',v:'$120M+ monthly',  p:4},
  {f:'🇪🇺',t:'Europe → Pakistan', c:'EUR',v:'$490M+ monthly',  p:4},
];

/* ── BLOG POSTS ────────────────────────────────────────── */
var POSTS = [
  {e:'💸',bg:'#E8F5EF',c:'UK Corridor',   t:'Wise vs Western Union: Which is cheaper for UK to Pakistan?',        x:'We compared both on a £500 transfer — the difference will surprise you.',       a:'Ali Raza',  av:'AR',r:'5 min read'},
  {e:'📱',bg:'#FBF6EA',c:'Guide',          t:'How to use Wise for the first time — complete guide for Pakistanis',  x:'Step-by-step walkthrough of setting up and sending your first transfer.',       a:'Sara Noor', av:'SN',r:'8 min read'},
  {e:'📊',bg:'#F3FAF6',c:'UAE Corridor',   t:'Best way to send money from UAE to Pakistan in 2026',                x:'AED to PKR comparison — Wise, WorldRemit, Exchange4Free and more.',            a:'M. Khan',   av:'MK',r:'6 min read'},
  {e:'🏦',bg:'#EEEDFE',c:'Guide',          t:'Roshan Digital Account — Everything you need to know 2026',          x:"Pakistan's overseas investment account explained for UK and UAE residents.",    a:'Fatima A.', av:'FA',r:'10 min'},
  {e:'💰',bg:'#FAECE7',c:'Saudi Corridor', t:'SAR to PKR — Best services for Saudi workers sending home',          x:'Al Rajhi vs Wise vs STC Pay — which gives the best rate?',                    a:'Omar A.',   av:'OA',r:'7 min read'},
  {e:'⚡',bg:'#E6F1FB',c:'Guide',          t:'Instant transfer to Pakistan: which services are actually instant?',  x:'We tested 5 services and timed every transfer. Results are surprising.',       a:'Ali Raza',  av:'AR',r:'4 min read'},
];

var FAQS = [
  {q:'Is RemitPK free to use?',a:'Yes, completely free. We earn affiliate commissions from providers — this never affects our rankings.'},
  {q:'How often are rates updated?',a:"Rates are updated every 4 hours. Always verify the final rate on the provider's site before transferring."},
  {q:'Which provider is cheapest for UK to Pakistan?',a:"Wise is almost always cheapest for bank transfers. Use our calculator to check today's exact rates."},
  {q:'Can I send cash for pickup in Pakistan?',a:'Yes — Western Union offers cash pickup at 10,000+ agent locations across Pakistan.'},
  {q:'Do you transfer money yourself?',a:"No. RemitPK is a comparison site only. We link you to the provider's website where transfers happen."},
];

var CHART = {
  GBP:[340,342,345,341,348,350,347,352,349,353,351,355,350,352,356,348,353,351,354,352,355,358,353,356,354,357,353,355,352,353],
  AED:[74,74.2,74.8,74.5,75.1,75.4,75.2,75.8,75.5,76,75.8,76.2,76,76.1,76.4,76.2,76.4,76.1,76.3,76.1,76.3,76.5,76.2,76.4,76.2,76.5,76.2,76.4,76.1,76.4],
  SAR:[72,72.2,72.8,72.5,73.1,73.4,73.2,73.8,73.5,74,73.8,74.2,74,74.1,74.4,74.2,74.5,74.1,74.3,74.1,74.3,74.6,74.2,74.5,74.2,74.6,74.2,74.5,74.1,74.85],
  USD:[270,271,273,270,274,275,274,276,275,277,276,278,277,277.5,278,277,278,276.5,277.5,276.5,277.5,279,277,278.5,277,278.5,277,277.5,276.5,278.5],
};

/* ── UTILS ─────────────────────────────────────────────── */
function getRates(c){
  var r = (window.RPK && window.RPK.rates) ? window.RPK.rates : RATES;
  return r[c] || r['GBP'] || {};
}
function sortedRates(c){
  var obj = getRates(c);
  return Object.keys(obj).map(function(k){
    return {k:k,rate:parseFloat(obj[k].rate)||0,fee:parseFloat(obj[k].fee)||0,time:obj[k].time||''};
  }).sort(function(a,b){return b.rate-a.rate;});
}
function bestRate(c){return sortedRates(c)[0]||{};}
function pInfo(k){return PROVS.find(function(p){return p.k===k;})||{lt:'?',bg:'#888',cl:'#fff',n:k,img:''};}
function sym(c){return {GBP:'£',USD:'$',CAD:'CA$',AED:'AED ',SAR:'SAR ',EUR:'€'}[c]||'';}
function affUrl(k){
  var a = (window.RPK && window.RPK.aff) ? window.RPK.aff : AFF;
  return a[k]||'#';
}

/* ── LOGO ──────────────────────────────────────────────── */
function logo(k,size){
  var p=pInfo(k); size=size||36;
  var br=size>40?'14':'10';
  var fs=Math.round(size*.28);
  return '<div style="width:'+size+'px;height:'+size+'px;border-radius:'+br+'px;background:'+p.bg+
    ';display:flex;align-items:center;justify-content:center;font-size:'+fs+
    'px;font-weight:800;color:'+p.cl+';overflow:hidden;flex-shrink:0">'+
    '<img src="'+IMG+p.img+'" alt="'+p.n+'" style="width:100%;height:100%;object-fit:cover;border-radius:inherit" '+
    'onerror="this.parentNode.innerHTML=\''+p.lt+'\'">'+
    '</div>';
}

/* ── SCROLL TO TOP ─────────────────────────────────────── */
function initScrollTop(){
  if(document.getElementById('rpk-stt')) return;
  if(!C('showScrollTop',true)) return;
  var btn=document.createElement('button');
  btn.id='rpk-stt';
  btn.className='scroll-top';
  btn.innerHTML='↑';
  btn.title='Back to top';
  btn.onclick=function(){window.scrollTo({top:0,behavior:'smooth'});};
  document.body.appendChild(btn);
  window.addEventListener('scroll',function(){
    btn.classList.toggle('show',window.scrollY>400);
  },{passive:true});
}

/* ── NAV ───────────────────────────────────────────────── */
function buildNav(pg){
  var site=C('siteName','RemitPK');
  var links=[
    {id:'home',l:'Home'},{id:'corridors',l:'Corridors'},{id:'rates',l:'Live Rates'},
    {id:'providers',l:'Providers'},{id:'blog',l:'Blog'},{id:'about',l:'About'},{id:'contact',l:'Contact'},
  ];
  return '<nav class="nav" id="rpk-nav">'+
    '<div class="W"><div class="nav-inner">'+
    '<div class="logo" onclick="App.go(\'home\')">'+
    '<div class="logo-mark">R</div>'+
    '<div>'+site.slice(0,-2)+'<span>'+site.slice(-2)+'</span></div></div>'+
    '<div class="nav-links" id="rpk-nav-links">'+
    links.map(function(lnk){
      return '<span class="nav-link'+(pg===lnk.id?' active':'')+'" onclick="App.go(\''+lnk.id+'\')">'+lnk.l+'</span>';
    }).join('')+
    '<span class="nav-cta" onclick="App.go(\'home\')">Compare Now</span>'+
    '</div>'+
    '<button class="burger" id="rpk-burger" onclick="App.toggleMenu()"><span></span><span></span><span></span></button>'+
    '</div></div></nav>';
}

/* ── FOOTER ────────────────────────────────────────────── */
function buildFooter(){
  var yr=new Date().getFullYear();
  var showNL=C('showNewsletter',true);
  var nl='';
  if(showNL){
    nl='<div class="nl-section"><div class="W"><div class="nl-inner">'+
      '<div class="nl-text"><h2>'+C('nlTitle','Get rate alerts in your inbox')+'</h2>'+
      '<p>'+C('nlSubtitle',"We'll notify you when GBP/PKR hits your target rate. Free, no spam.")+'</p></div>'+
      '<div class="nl-form">'+
      '<input class="nl-input" type="email" id="nl-email" placeholder="your@email.com">'+
      '<button class="nl-btn" onclick="App.newsletter()">Get Alerts</button>'+
      '<div class="nl-msg" id="nl-msg"></div>'+
      '</div></div></div></div>';
  }
  return nl+
    '<footer class="footer"><div class="footer-main"><div class="W"><div class="footer-grid">'+
    '<div class="footer-brand">'+
    '<div class="logo logo-footer" onclick="App.go(\'home\')" style="cursor:pointer">'+
    '<div class="logo-mark">R</div><div>Remit<span>PK</span></div></div>'+
    '<p>'+C('footerTagline',"Pakistan's most trusted remittance comparison tool.")+'</p>'+
    '<div class="socials">'+
    '<a class="soc-btn" href="'+C('facebookUrl','#')+'" target="_blank" rel="noopener">f</a>'+
    '<a class="soc-btn" href="'+C('linkedinUrl','#')+'" target="_blank" rel="noopener">in</a>'+
    '<a class="soc-btn" href="'+C('twitterUrl','#')+'" target="_blank" rel="noopener">𝕏</a>'+
    '<a class="soc-btn" href="'+C('youtubeUrl','#')+'" target="_blank" rel="noopener">▶</a>'+
    '</div>'+
    '<p class="footer-made">Built by <a href="https://github.com/ispawoo" target="_blank" rel="noopener">Yasir Ispawoo</a> · v2.1</p>'+
    '</div>'+
    '<div><div class="footer-col-title">Corridors</div>'+
    ['UK to Pakistan','UAE to Pakistan','Saudi Arabia to Pakistan','USA to Pakistan','Canada to Pakistan'].map(function(l){
      return '<span class="footer-link" onclick="App.go(\'corridors\')">'+l+'</span>';
    }).join('')+'</div>'+
    '<div><div class="footer-col-title">Providers</div>'+
    [['providers','Overview'],['provider-wise','Wise Review'],['provider-worldremit','WorldRemit Review'],
     ['provider-remitly','Remitly Review'],['provider-westernunion','Western Union Review']].map(function(x){
      return '<span class="footer-link" onclick="App.go(\''+x[0]+'\')">'+x[1]+'</span>';
    }).join('')+'</div>'+
    '<div><div class="footer-col-title">Company</div>'+
    [['about','About RemitPK'],['blog','Blog & Guides'],['contact','Contact'],
     ['disclaimer','Affiliate Disclosure'],['disclaimer','Privacy Policy']].map(function(x){
      return '<span class="footer-link" onclick="App.go(\''+x[0]+'\')">'+x[1]+'</span>';
    }).join('')+'</div>'+
    '</div></div></div>'+
    '<div class="footer-bottom"><div class="W"><div class="footer-bottom-inner">'+
    '<div class="footer-credits">© '+yr+' RemitPK · Built by <span onclick="window.open(\'https://github.com/ispawoo\',\'_blank\')">Yasir Ispawoo</span> · Rates indicative only · <span onclick="App.go(\'disclaimer\')">Affiliate disclosure</span></div>'+
    '<div class="footer-legal">'+
    '<span class="footer-legal-link" onclick="App.go(\'disclaimer\')">Privacy</span>'+
    '<span class="footer-legal-link" onclick="App.go(\'disclaimer\')">Terms</span>'+
    '<span class="footer-legal-link" onclick="App.go(\'disclaimer\')">Disclaimer</span>'+
    '</div></div></div></div></footer>';
}

/* ── CALC CARD ─────────────────────────────────────────── */
function buildCalc(c,amt){
  c=c||'GBP'; amt=amt||500;
  var sm=sym(c);
  var opts=['GBP','AED','SAR','USD','CAD'].map(function(x){
    var lbl={GBP:'🇬🇧 GBP',AED:'🇦🇪 AED',SAR:'🇸🇦 SAR',USD:'🇺🇸 USD',CAD:'🇨🇦 CAD'}[x];
    return '<option value="'+x+'"'+(x===c?' selected':'')+'>'+lbl+'</option>';
  }).join('');
  var rows=sortedRates(c).map(function(d,i){
    var p=pInfo(d.k),fee=d.fee,recv=Math.round((amt-fee)*d.rate);
    var fs=fee===0?'Free':sm+fee.toFixed(2)+' fee';
    return '<a class="crr'+(i===0?' best':'')+'" href="'+affUrl(d.k)+'" target="_blank" rel="noopener sponsored">'+
      logo(d.k,36)+
      '<div class="crr-info"><div class="crr-name">'+p.n+(i===0?'<span class="best-badge">Best</span>':'')+'</div>'+
      '<div class="crr-meta">'+fs+' · '+d.time+'</div></div>'+
      '<div class="crr-amt"><div class="crr-pkr">PKR '+recv.toLocaleString()+'</div>'+
      '<div class="crr-fee">'+d.rate.toFixed(2)+' rate</div></div></a>';
  }).join('');
  return '<div class="calc-card">'+
    '<div class="calc-title">'+C('calcTitle','Find the best rate now')+'</div>'+
    '<div class="calc-row">'+
    '<div class="calc-iw"><div class="calc-lbl">You send</div>'+
    '<input class="calc-input" type="number" id="calc-amt" value="'+amt+'" min="1" max="99999" oninput="App.calcUpdate()"></div>'+
    '<div class="calc-iw" style="max-width:160px"><div class="calc-lbl">From</div>'+
    '<select class="calc-sel" id="calc-from" onchange="App.calcUpdate()">'+opts+'</select></div></div>'+
    '<button class="calc-btn" onclick="App.calcUpdate()">Compare Rates →</button>'+
    '<div class="calc-results" id="calc-results">'+rows+'</div>'+
    '<div class="calc-foot">Rates updated today · <a onclick="App.go(\'disclaimer\')">Affiliate disclosure</a></div>'+
    '</div>';
}

/* ── RATE TABLE ────────────────────────────────────────── */
function buildTable(c,amt){
  c=c||'GBP'; amt=amt||500;
  var sm=sym(c);
  var rows=sortedRates(c).map(function(d,i){
    var p=pInfo(d.k),fee=d.fee,recv=Math.round((amt-fee)*d.rate);
    var t=(d.time||'').toLowerCase();
    var sc=t.indexOf('instant')>-1||t.indexOf('min')>-1?'spd-f':t.indexOf('day')>-1?'spd-s':'spd-m';
    var icon=sc==='spd-f'?'⚡':'🕐';
    return '<tr class="'+(i===0?'hl':'')+'">'+
      '<td><div class="prov-cell">'+logo(d.k,42)+
      '<div><div style="font-weight:600;font-size:14px">'+p.n+(i===0?' <span class="tag tag-g" style="font-size:9px">Best</span>':'')+
      '</div><div style="font-size:11px;color:var(--ink3)">'+(i===0?'Mid-market rate':'Online transfer')+'</div></div></div></td>'+
      '<td class="'+(i===0?'rate-good':'rate-mid')+'">'+d.rate.toFixed(2)+' PKR</td>'+
      '<td>'+(fee===0?'<span style="color:var(--accent);font-weight:600">Free</span>':sm+fee.toFixed(2))+'</td>'+
      '<td style="font-weight:700;font-family:var(--fd);font-size:16px">PKR '+recv.toLocaleString()+'</td>'+
      '<td><span class="spd '+sc+'">'+icon+' '+d.time+'</span></td>'+
      '<td><a class="btn" href="'+affUrl(d.k)+'" target="_blank" rel="noopener sponsored" style="font-size:12px;padding:8px 16px">Transfer →</a></td>'+
      '</tr>';
  }).join('');
  return '<div class="table-wrap"><table class="rate-tbl"><thead><tr>'+
    '<th>Provider</th><th>Exchange Rate</th><th>Fee</th><th>Recipient Gets</th><th>Speed</th><th></th>'+
    '</tr></thead><tbody>'+rows+'</tbody></table></div>'+
    '<p class="tbl-disc">'+C('disclaimer','Rates indicative only. Updated today. We earn affiliate commissions — this does not affect our rankings.')+'</p>';
}

/* ── CHART ─────────────────────────────────────────────── */
function buildChart(c){
  var vals=CHART[c]||CHART.GBP;
  var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals),rng=mx-mn||1;
  var bars=vals.map(function(v,i){
    var h=Math.round(((v-mn)/rng)*175+10);
    return '<div class="chart-bar" style="height:'+h+'px;opacity:'+(i===vals.length-1?'1':'0.45')+'" title="PKR '+v.toFixed(2)+'"></div>';
  }).join('');
  return '<div class="chart-box"><div class="chart-title">'+c+' → PKR — Last 30 days</div>'+
    '<div class="chart-bars">'+bars+'</div>'+
    '<div class="chart-x"><span>Apr 15</span><span>Apr 22</span><span>Apr 29</span><span>May 6</span><span>May 13</span><span>Today</span></div>'+
    '</div>';
}

/* ── CORRIDORS GRID ────────────────────────────────────── */
function buildCorGrid(){
  return '<div class="cor-grid">'+CORS.map(function(c){
    var b=bestRate(c.c),rStr=b.rate?b.rate.toFixed(2):'—';
    return '<div class="cor-card" onclick="App.goCorr(\''+c.c+'\')">'+
      '<div class="cor-flags"><div class="flag">'+c.f+'</div><div class="flag-arr">→</div><div class="flag">🇵🇰</div></div>'+
      '<div class="cor-title">'+c.t+'</div><div class="cor-meta">'+c.c+' · '+c.v+'</div>'+
      '<div class="cor-rate">'+rStr+'</div><div class="cor-rate-lbl">Best PKR per '+c.c+' 1 today</div>'+
      '<div class="cor-link">'+c.p+' providers →</div></div>';
  }).join('')+'</div>';
}

/* ── BLOG CARDS ────────────────────────────────────────── */
function buildBlog(posts){
  return (posts||POSTS).map(function(p){
    return '<div class="blog-card" onclick="App.go(\'blog-single\')">'+
      '<div class="blog-thumb" style="background:'+p.bg+'">'+p.e+'</div>'+
      '<div class="blog-body"><div class="blog-cat">'+p.c+'</div>'+
      '<div class="blog-title">'+p.t+'</div><div class="blog-exc">'+p.x+'</div>'+
      '<div class="blog-meta"><div class="blog-author"><div class="blog-av">'+p.av+'</div><span>'+p.a+'</span></div>'+
      '<span>'+p.r+'</span></div></div></div>';
  }).join('');
}

/* ── FAQS ──────────────────────────────────────────────── */
function buildFaqs(){
  return FAQS.map(function(f,i){
    return '<div class="faq-item" id="faq-'+i+'">'+
      '<button class="faq-q" onclick="App.toggleFaq('+i+')">'+
      '<span>'+f.q+'</span><div class="faq-arr">▾</div></button>'+
      '<div class="faq-a">'+f.a+'</div></div>';
  }).join('');
}

/* ── BREADCRUMB ────────────────────────────────────────── */
function bc(items){
  var h='<div class="bc"><span class="lk" onclick="App.go(\'home\')">Home</span>';
  items.forEach(function(item){
    h+='<span class="sep">/</span>';
    h+=item[1]?'<span class="lk" onclick="App.go(\''+item[1]+'\')">'+item[0]+'</span>':'<span>'+item[0]+'</span>';
  });
  return h+'</div>';
}

/* ══════════════ PAGES ══════════════════════════════════ */

function pgHome(){
  var trustBar='';
  if(C('showTrustBar',true)){
    trustBar='<div class="trust-bar"><div class="W"><div class="trust-inner">'+
      ['Free to use','No hidden fees','5+ providers compared','Updated every 4 hours','Trusted by 10,000+ Pakistanis'].map(function(t){
        return '<div class="trust-item"><span class="trust-chk">✓</span>'+t+'</div>';
      }).join('')+
      '</div></div></div>';
  }
  return '<section class="hero"><div class="W"><div class="hero-grid">'+
    '<div>'+
    '<div class="hero-eyebrow"><span class="pulse"></span> Live rates — updated every 4 hours</div>'+
    '<h1 class="h1">Send Money to<br><em>Pakistan</em><br>Smarter.</h1>'+
    '<p class="sub" style="max-width:520px;margin-bottom:48px">'+C('heroSubtitle','Compare Wise, WorldRemit, Western Union and more — save up to £60 per transfer.')+'</p>'+
    '<div class="hero-stats">'+
    '<div class="hs-item"><div class="hs-num">'+C('stat1Num','$38.3B')+'</div><div class="hs-lbl">'+C('stat1Lbl','Pakistan remittances 2025')+'</div></div>'+
    '<div class="hs-item"><div class="hs-num">'+C('stat2Num','£42')+'</div><div class="hs-lbl">'+C('stat2Lbl','Average savings per transfer')+'</div></div>'+
    '<div class="hs-item"><div class="hs-num">'+C('stat3Num','5+')+'</div><div class="hs-lbl">'+C('stat3Lbl','Providers compared')+'</div></div>'+
    '</div></div>'+
    '<div class="hero-right">'+buildCalc(selCur)+'</div>'+
    '</div></div></section>'+
    trustBar+
    '<section class="sec"><div class="W">'+
    '<div class="sh"><div class="ey">Corridors</div><h2 class="h2">Top sending routes to Pakistan</h2>'+
    '<p class="sub">Compare rates for the most popular money transfer corridors.</p></div>'+
    buildCorGrid()+'</div></section>'+
    '<section class="sec surf"><div class="W">'+
    '<div class="sh tc" style="margin:0 auto"><div class="ey">Provider Comparison</div>'+
    '<h2 class="h2">Which service is cheapest today?</h2>'+
    '<p class="sub">For sending £500 from UK to Pakistan — all fees included.</p></div>'+
    buildTable('GBP',500)+'</div></section>'+
    '<section class="sec"><div class="W">'+
    '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">'+
    '<div class="sh"><div class="ey">Latest Guides</div><h2 class="h2">Learn to save more</h2></div>'+
    '<span class="btn-outline" onclick="App.go(\'blog\')">View all articles →</span></div>'+
    '<div class="blog-grid">'+buildBlog(POSTS.slice(0,3))+'</div>'+
    '</div></section>'+
    '<section class="ssm surf"><div class="W" style="max-width:760px">'+
    '<div class="tc" style="margin-bottom:40px"><div class="ey">FAQ</div><h2 class="h2">Common questions</h2></div>'+
    buildFaqs()+'</div></section>';
}

function pgCorridors(){
  var tabs=['GBP','AED','SAR','USD','CAD'].map(function(c){
    var cor=CORS.find(function(x){return x.c===c;})||{f:'🌍'};
    var sel=c===selCur;
    return '<button id="ctab-'+c+'" onclick="App.selectCorr(\''+c+'\')" style="padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;border:1.5px solid '+(sel?'var(--accent)':'var(--border2)')+';background:'+(sel?'var(--accent)':'#fff')+';color:'+(sel?'#fff':'var(--ink2)')+'">'+cor.f+' '+c+'</button>';
  }).join('');
  return '<div class="page-hero"><div class="W">'+bc([['Corridors']])+
    '<div class="ey">All Corridors</div><h1>Money transfer corridors to Pakistan</h1>'+
    '<p class="sub">Real-time rate comparison for every major sending route.</p></div></div>'+
    '<section class="sec"><div class="W">'+buildCorGrid()+
    '<div style="margin-top:56px">'+
    '<div class="tc" style="margin-bottom:24px"><h2 class="h2" style="margin-bottom:8px">Compare rates by currency</h2></div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:32px">'+tabs+'</div>'+
    '<div id="corr-table">'+buildTable(selCur,500)+'</div>'+
    '</div></div></section>';
}

function pgRates(){
  var curs=[{c:'GBP',f:'🇬🇧',s:'£'},{c:'AED',f:'🇦🇪',s:'AED'},{c:'SAR',f:'🇸🇦',s:'SAR'},{c:'USD',f:'🇺🇸',s:'$'}];
  var cards=curs.map(function(x){
    var b=bestRate(x.c),rStr=b.rate?b.rate.toFixed(2):'—';
    return '<div class="tracker-card'+(x.c===selCur?' sel':'')+'" onclick="App.switchRate(\''+x.c+'\')" id="rcard-'+x.c+'">'+
      '<div class="tr-pair">'+x.f+' '+x.c+' → PKR</div>'+
      '<div class="tr-rate">'+rStr+'</div>'+
      '<div class="tr-sub">per '+x.s+'1 (Wise best)</div>'+
      '<div><span class="tr-chg chg-up">▲ +0.8%</span></div></div>';
  }).join('');
  return '<div class="page-hero"><div class="W">'+bc([['Live Rates']])+
    '<div class="ey">PKR Exchange Rates</div><h1>Live rates — updated every 4 hours</h1>'+
    '<p class="sub">Track GBP, AED, SAR, USD to Pakistani Rupee. Click any card to compare providers.</p></div></div>'+
    '<section class="ssm"><div class="W">'+
    '<div class="tracker-grid">'+cards+'</div>'+
    '<div id="rate-chart">'+buildChart(selCur)+'</div>'+
    '<div id="rate-table">'+buildTable(selCur,500)+'</div>'+
    '</div></section>';
}

function pgProviders(){
  var cards=PROVS.map(function(p){
    var stars='';for(var i=0;i<5;i++)stars+=i<Math.round(p.score/2)?'★':'☆';
    var featured=p.k==='wise';
    return '<div class="prov-listing-card'+(featured?' featured':'')+'" onclick="App.go(\'provider-'+p.k+'\')">'+
      (featured?'<span class="tag tag-g" style="position:absolute;top:16px;left:16px;font-size:10px">Editor\'s Choice</span>':'')+
      '<div class="plc-score">'+p.score+'<span>/10</span></div>'+
      '<div class="plc-top" style="margin-top:'+(featured?'32':'0')+'px">'+logo(p.k,56)+
      '<div><div class="plc-name">'+p.n+'</div><div class="plc-type">'+p.type+'</div></div></div>'+
      '<div class="plc-stars">'+stars+'</div>'+
      '<div class="plc-desc">'+p.desc+'</div>'+
      '<div class="plc-stats">'+
      '<div class="plc-stat"><div class="plc-stat-lbl">Delivery</div><div class="plc-stat-val" style="font-size:12px">'+p.deliveryTime.split('–')[0].trim()+'</div></div>'+
      '<div class="plc-stat"><div class="plc-stat-lbl">Method</div><div class="plc-stat-val" style="font-size:12px">'+p.method.split(',')[0]+'</div></div>'+
      '<div class="plc-stat"><div class="plc-stat-lbl">Min</div><div class="plc-stat-val" style="font-size:12px">'+p.minTransfer+'</div></div>'+
      '</div>'+
      '<a class="btn" onclick="event.stopPropagation();App.go(\'provider-'+p.k+'\')" style="font-size:12px;margin-right:8px">Read Review →</a>'+
      '<a class="btn-outline" href="'+affUrl(p.k)+'" target="_blank" rel="noopener sponsored" onclick="event.stopPropagation()" style="font-size:12px">Transfer →</a>'+
      '</div>';
  }).join('');
  return '<div class="page-hero"><div class="W">'+bc([['Providers']])+
    '<div class="ey">Honest Reviews</div><h1>Money transfer provider reviews</h1>'+
    '<p class="sub">Independent, unbiased reviews for Pakistani senders. We test every service.</p></div></div>'+
    '<section class="sec"><div class="W"><div class="prov-cards">'+cards+'</div></div></section>';
}

function pgProviderDetail(k){
  var p=PROVS.find(function(x){return x.k===k;});
  if(!p) return pgProviders();
  var scores=[['Exchange Rate',p.scores.rate],['Fees',p.scores.fee],['Speed',p.scores.speed],['Ease of use',p.scores.ease],['Support',p.scores.support]];
  var stars='';for(var i=0;i<5;i++)stars+=i<Math.round(p.score/2)?'★':'☆';
  var facts=[['Best for',p.bestFor],['Min Transfer',p.minTransfer],['Max Transfer',p.maxTransfer],['Delivery',p.deliveryTime],['Method',p.method]];
  var d=sortedRates('GBP').find(function(x){return x.k===k;})||{rate:0,fee:0,time:''};
  var recv=Math.round((500-d.fee)*d.rate);
  var otherProvs=PROVS.filter(function(x){return x.k!==k;}).map(function(x){
    return '<span class="btn-outline" onclick="App.go(\'provider-'+x.k+'\')" style="font-size:12px;padding:7px 14px">'+x.n+' →</span>';
  }).join('');
  return '<div class="page-hero"><div class="W">'+bc([['Providers','providers'],[p.n+' Review']])+
    '<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">'+logo(k,52)+
    '<div><div class="ey" style="margin-bottom:2px">Provider Review</div>'+
    '<h1 style="font-family:var(--fd);font-size:clamp(22px,4vw,40px);font-weight:800;letter-spacing:-1px;color:var(--ink)">'+p.n+' Review 2026</h1>'+
    '</div></div>'+
    '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">'+
    '<div class="stars">'+stars+'</div>'+
    '<span style="font-family:var(--fd);font-size:20px;font-weight:700;color:var(--accent)">'+p.score+'/10</span>'+
    '<span class="tag tag-g">Reviewed May 2026</span>'+
    '</div></div></div>'+
    '<section class="ssm"><div class="W"><div class="rev-grid">'+
    '<div class="prose">'+
    '<div class="callout"><p>💡 '+p.featText+'</p></div>'+
    '<h2>About '+p.n+'</h2><p>'+p.detail+'</p>'+
    '<h2>Fees & rates for Pakistan transfers</h2>'+
    '<ul><li><strong>Exchange rate:</strong> '+d.rate.toFixed(2)+' PKR per £1</li>'+
    '<li><strong>Transfer fee:</strong> '+(d.fee===0?'Free':'£'+d.fee.toFixed(2))+'</li>'+
    '<li><strong>Recipient gets (£500):</strong> PKR '+recv.toLocaleString()+'</li>'+
    '<li><strong>Delivery:</strong> '+d.time+'</li></ul>'+
    '<h2>How to use '+p.n+' to send money to Pakistan</h2>'+
    '<p>1. Create your account at the link below.<br>2. Enter the amount and select Pakistan.<br>3. Enter recipient bank details.<br>4. Review rate and confirm transfer.</p>'+
    '<a class="btn btn-lg" href="'+affUrl(k)+'" target="_blank" rel="noopener sponsored" style="margin-top:24px;display:inline-flex">Open '+p.n+' Account →</a>'+
    '<p style="font-size:11px;color:var(--ink3);margin-top:8px">Affiliate link · <a onclick="App.go(\'disclaimer\')">See disclosure</a></p>'+
    '<h2>Compare with other providers</h2>'+
    '<div style="display:flex;gap:10px;flex-wrap:wrap;margin:16px 0">'+otherProvs+'</div>'+
    buildTable('GBP',500)+
    '</div>'+
    '<div class="rev-sidebar">'+
    '<div class="score-card">'+
    '<div class="score-num">'+p.score+'</div><div class="score-lbl">RemitPK Score / 10</div>'+
    '<div class="stars" style="justify-content:center;margin-bottom:20px">'+stars+'</div>'+
    '<div class="score-bars">'+scores.map(function(s){
      return '<div class="sb-row"><div class="sb-name">'+s[0]+'</div>'+
        '<div class="sb-track"><div class="sb-fill" style="width:'+(s[1]*10)+'%"></div></div>'+
        '<div class="sb-val">'+s[1]+'</div></div>';
    }).join('')+'</div></div>'+
    '<div class="pros-cons">'+
    '<div class="pc-title">Pros</div>'+p.pros.map(function(x){return '<div class="pro-item"><div class="pro-dot">✓</div><span>'+x+'</span></div>';}).join('')+
    '<div class="pc-title" style="margin-top:16px">Cons</div>'+p.cons.map(function(x){return '<div class="con-item"><div class="con-dot">✗</div><span>'+x+'</span></div>';}).join('')+
    '</div>'+
    '<div style="background:#fff;border-radius:var(--r);border:1px solid var(--border);padding:20px;margin-top:14px">'+
    '<div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px">Quick Facts</div>'+
    facts.map(function(f){
      return '<div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border);font-size:13px">'+
        '<span style="color:var(--ink3);font-weight:500">'+f[0]+'</span>'+
        '<span style="color:var(--ink);font-weight:600;text-align:right;max-width:60%">'+f[1]+'</span></div>';
    }).join('')+
    '</div>'+
    '<a class="btn" href="'+affUrl(k)+'" target="_blank" rel="noopener sponsored" style="width:100%;justify-content:center;display:flex;margin-top:14px">Use '+p.n+' →</a>'+
    '</div></div></div></section>';
}

function pgBlog(){
  return '<div class="page-hero"><div class="W">'+bc([['Blog']])+
    '<div class="ey">Guides & Articles</div><h1>Learn to send money smarter</h1>'+
    '<p class="sub">Expert guides, rate alerts, and tips for the Pakistani diaspora.</p></div></div>'+
    '<section class="sec"><div class="W">'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:32px">'+
    '<button class="btn" style="font-size:13px;padding:8px 16px">All Articles</button>'+
    ['UK Corridor','UAE Corridor','Provider Reviews','Guides','Urdu'].map(function(c){
      return '<button class="btn-outline" style="font-size:13px;padding:8px 16px">'+c+'</button>';
    }).join('')+'</div>'+
    '<div class="blog-grid">'+buildBlog()+'</div>'+
    '</div></section>';
}

function pgBlogSingle(){
  return '<div class="blog-single-top"><div class="W">'+
    bc([['Blog','blog'],['UK Corridor']])+
    '<span class="tag tag-g" style="margin-bottom:16px">UK Corridor</span>'+
    '<h1 style="font-family:var(--fd);font-size:clamp(24px,4vw,44px);font-weight:800;color:var(--ink);line-height:1.1;letter-spacing:-1.5px;max-width:760px;margin:12px 0 20px">'+
    'Wise vs Western Union: Which is cheaper for UK to Pakistan transfers in 2026?</h1>'+
    '<div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;font-size:14px;color:var(--ink3)">'+
    '<div style="display:flex;align-items:center;gap:8px"><div class="blog-av">AR</div><span>Ali Raza</span></div>'+
    '<span>May 15, 2026</span><span>5 min read</span><span class="tag tag-g">Updated today</span>'+
    '</div></div></div>'+
    '<section class="ssm"><div class="W">'+
    '<div style="display:grid;grid-template-columns:1fr 300px;gap:56px;align-items:start" class="bsg-grid">'+
    '<div class="prose">'+
    '<p>If you\'re sending money from the UK to Pakistan, the difference between Wise and Western Union could mean thousands of rupees per transfer. We tested both with a £500 transfer.</p>'+
    '<h2>The headline numbers</h2>'+
    '<ul><li><strong>Wise:</strong> PKR 175,141 · fee: £4.13 · instant</li>'+
    '<li><strong>WorldRemit:</strong> PKR 174,351 · fee: £2.99 · minutes</li>'+
    '<li><strong>Western Union:</strong> PKR 168,202 · fee: £9.90 · 1-2 days</li></ul>'+
    '<div class="callout"><p>💡 The biggest factor isn\'t the fee — it\'s the exchange rate. Wise uses the mid-market rate; Western Union marks up by 2–4%.</p></div>'+
    '<h2>Our verdict</h2>'+
    '<p>For UK to Pakistan bank transfers, Wise wins on rate, fee, and speed.</p>'+
    '<a class="btn" onclick="App.go(\'home\')" style="margin-top:16px;display:inline-flex">Compare live rates →</a>'+
    '</div>'+
    '<div><div style="background:#fff;border-radius:var(--r);border:1px solid var(--border);padding:24px;position:sticky;top:calc(var(--nav-h) + 16px)">'+
    '<div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px">Contents</div>'+
    ['The headline numbers','Why WU charges more?','Our verdict'].map(function(t){
      return '<div style="font-size:13px;color:var(--ink3);padding:8px 0;border-bottom:1px solid var(--border);cursor:pointer" onmouseover="this.style.color=\'var(--accent)\'" onmouseout="this.style.color=\'var(--ink3)\'">'+t+'</div>';
    }).join('')+
    '<button class="btn" onclick="App.go(\'home\')" style="width:100%;justify-content:center;margin-top:16px;font-size:13px">Compare rates →</button>'+
    '</div></div></div></div></section>';
}

function pgAbout(){
  return '<div class="about-top"><div class="W">'+bc([['About']])+
    '<div class="about-grid">'+
    '<div><div class="ey">Our Story</div>'+
    '<h2 class="h2" style="margin-bottom:20px">Built by Pakistanis,<br>for Pakistanis.</h2>'+
    '<p class="sub" style="margin-bottom:18px">'+C('aboutText1','RemitPK was founded after our team got tired of losing money on every transfer home.')+'</p>'+
    '<p class="sub">'+C('aboutText2','So we built the tool we wished existed — a single place to compare all major providers.')+'</p></div>'+
    '<div class="stat-box">'+
    '<div><div class="stat-num">'+C('aboutStat1Num','$38B+')+'</div><div class="stat-lbl">'+C('aboutStat1Lbl','Pakistan received in remittances FY2025')+'</div></div>'+
    '<div><div class="stat-num">'+C('aboutStat2Num','£42')+'</div><div class="stat-lbl">'+C('aboutStat2Lbl','Average savings per transfer')+'</div></div>'+
    '<div><div class="stat-num">'+C('aboutStat3Num','10K+')+'</div><div class="stat-lbl">'+C('aboutStat3Lbl','Pakistanis using RemitPK monthly')+'</div></div>'+
    '</div></div></div></div>'+
    '<section class="ssm surf"><div class="W">'+
    '<div class="tc" style="margin-bottom:40px"><div class="ey">The Team</div><h2 class="h2">Who\'s behind RemitPK</h2></div>'+
    '<div class="team-grid">'+
    [['YA',C('teamName1','Yasir Ispawoo'),C('teamRole1','Founder & Developer'),'#1A6B4A'],
     ['SN',C('teamName2','Sara N.'),C('teamRole2','Content & Research'),'#3C3489'],
     ['MK',C('teamName3','M. Khan'),C('teamRole3','UAE Correspondent'),'#C9A84C']].map(function(t){
      return '<div class="team-card"><div class="team-av" style="background:'+t[3]+'">'+t[0]+'</div>'+
        '<div class="team-name">'+t[1]+'</div><div class="team-role">'+t[2]+'</div></div>';
    }).join('')+'</div></div></section>';
}

function pgContact(){
  return '<div class="page-hero"><div class="W">'+bc([['Contact']])+
    '<div class="ey">Get in Touch</div><h1>Contact us</h1>'+
    '<p class="sub">Questions, corrections, or partnership inquiries.</p></div></div>'+
    '<section class="ssm"><div class="W"><div class="contact-grid">'+
    '<div class="contact-form">'+
    '<h2 style="font-family:var(--fd);font-size:22px;font-weight:700;color:var(--ink);margin-bottom:24px">Send us a message</h2>'+
    '<div class="form-group"><label class="form-label">Full Name</label><input class="form-input" type="text" id="c-name" placeholder="Your name"></div>'+
    '<div class="form-group"><label class="form-label">Email Address</label><input class="form-input" type="email" id="c-email" placeholder="your@email.com"></div>'+
    '<div class="form-group"><label class="form-label">Subject</label><input class="form-input" type="text" id="c-subj" placeholder="Your subject"></div>'+
    '<div class="form-group"><label class="form-label">Message</label><textarea class="form-textarea" id="c-msg" placeholder="Your message..."></textarea></div>'+
    '<button class="form-submit" onclick="App.sendContact()">Send Message</button>'+
    '<div id="c-form-msg" style="margin-top:12px;font-size:13px"></div></div>'+
    '<div>'+
    [['✉️',C('contactEmail','hello@remitpk.com'),'Email'],
     ['📍',C('contactCity','Islamabad, Pakistan'),'Based in'],
     ['📣',C('contactPartner','partnerships@remitpk.com'),'Partnerships']].map(function(x){
      return '<div class="contact-item"><div class="contact-ico">'+x[0]+'</div>'+
        '<div><div class="contact-t">'+x[2]+'</div><div class="contact-v">'+x[1]+'</div></div></div>';
    }).join('')+
    '<div style="margin-top:20px;padding:18px;background:#fff;border-radius:var(--r);border:1px solid var(--border)">'+
    '<div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:8px">Affiliate Disclosure</div>'+
    '<p style="font-size:13px;color:var(--ink3);line-height:1.6;font-weight:300">RemitPK earns commissions when you open an account through our links. This keeps the site free and never influences our ratings.</p>'+
    '</div></div></div></div></section>';
}

function pgDisclaimer(){
  return '<div class="W"><div class="legal-wrap">'+bc([['Disclaimer']])+
    '<h1>Disclaimer & Affiliate Disclosure</h1><div class="legal-date">Last updated: May 2026 · Theme v2.1</div>'+
    '<h2>Affiliate Relationships</h2>'+
    '<p>RemitPK participates in affiliate programs with Wise, WorldRemit, Remitly, and Western Union. When you use our links, we may earn a commission at no extra cost to you. This never affects our ratings.</p>'+
    '<h2>Rate Accuracy</h2>'+
    '<p>Exchange rates are indicative only and updated every 4 hours. Always verify on the provider\'s website before transferring.</p>'+
    '<ul><li>Rates sourced from provider APIs and public calculators</li>'+
    '<li>We are not responsible for rate discrepancies</li>'+
    '<li>RemitPK is a comparison service — we do not process transfers</li></ul>'+
    '<h2>Not Financial Advice</h2>'+
    '<p>Nothing here constitutes financial advice. Always research before making financial decisions.</p>'+
    '<h2>Theme Credit</h2>'+
    '<p>RemitPK theme v2.1 built by <a href="https://github.com/ispawoo" target="_blank" rel="noopener">Yasir Ispawoo</a>.</p>'+
    '<h2>Contact</h2>'+
    '<p>Questions? <a onclick="App.go(\'contact\')">Contact us here</a>.</p>'+
    '</div></div>';
}

/* ══════════════ ROUTER ═════════════════════════════════ */
var PAGES = {
  home:pgHome, corridors:pgCorridors, rates:pgRates,
  providers:pgProviders, blog:pgBlog, 'blog-single':pgBlogSingle,
  about:pgAbout, contact:pgContact, disclaimer:pgDisclaimer,
};

function render(pg){
  curPage = pg || 'home';
  var content = '';
  if(curPage.indexOf('provider-')===0){
    content = pgProviderDetail(curPage.replace('provider-',''));
  } else {
    var fn = PAGES[curPage];
    content = fn ? fn() : pgHome();
  }
  var app = document.getElementById('rpk');
  if(!app){ console.error('RemitPK: #rpk div not found'); return; }
  app.innerHTML = buildNav(curPage)+'<div class="page-anim">'+content+'</div>'+buildFooter();
  window.scrollTo({top:0,behavior:'smooth'});
  // Sticky nav shadow
  var nav = document.getElementById('rpk-nav');
  if(nav){
    window.removeEventListener('scroll', window._rpkScroll);
    window._rpkScroll = function(){ nav.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', window._rpkScroll, {passive:true});
  }
  initScrollTop();
}

/* ══════════════ PUBLIC API ═════════════════════════════ */
window.App = {
  go: function(pg){ render(pg); },

  goCorr: function(c){ selCur = c; render('corridors'); },

  toggleMenu: function(){
    var l = document.getElementById('rpk-nav-links');
    var b = document.getElementById('rpk-burger');
    if(l) l.classList.toggle('open');
    if(b) b.classList.toggle('open');
  },

  calcUpdate: function(){
    var ae = document.getElementById('calc-amt');
    var ce = document.getElementById('calc-from');
    var re = document.getElementById('calc-results');
    if(!ae||!ce||!re) return;
    var amt = parseFloat(ae.value)||500, c = ce.value||'GBP', sm = sym(c);
    selCur = c;
    re.innerHTML = sortedRates(c).map(function(d,i){
      var p=pInfo(d.k),fee=d.fee,recv=Math.round((amt-fee)*d.rate);
      var fs=fee===0?'Free':sm+fee.toFixed(2)+' fee';
      return '<a class="crr'+(i===0?' best':'')+'" href="'+affUrl(d.k)+'" target="_blank" rel="noopener sponsored">'+
        logo(d.k,36)+
        '<div class="crr-info"><div class="crr-name">'+p.n+(i===0?'<span class="best-badge">Best</span>':'')+'</div>'+
        '<div class="crr-meta">'+fs+' · '+d.time+'</div></div>'+
        '<div class="crr-amt"><div class="crr-pkr">PKR '+recv.toLocaleString()+'</div>'+
        '<div class="crr-fee">'+d.rate.toFixed(2)+' rate</div></div></a>';
    }).join('');
  },

  switchRate: function(c){
    selCur = c;
    ['GBP','AED','SAR','USD'].forEach(function(x){
      var el = document.getElementById('rcard-'+x);
      if(el) el.classList.toggle('sel', x===c);
    });
    var chart = document.getElementById('rate-chart');
    var table = document.getElementById('rate-table');
    if(chart) chart.innerHTML = buildChart(c);
    if(table) table.innerHTML = buildTable(c,500);
  },

  selectCorr: function(c){
    selCur = c;
    ['GBP','AED','SAR','USD','CAD'].forEach(function(x){
      var btn = document.getElementById('ctab-'+x);
      if(btn){
        btn.style.background = x===c?'var(--accent)':'#fff';
        btn.style.color = x===c?'#fff':'var(--ink2)';
        btn.style.borderColor = x===c?'var(--accent)':'var(--border2)';
      }
    });
    var t = document.getElementById('corr-table');
    if(t) t.innerHTML = buildTable(c,500);
  },

  toggleFaq: function(i){
    var item = document.getElementById('faq-'+i);
    if(!item) return;
    var wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(function(el){el.classList.remove('open');});
    if(!wasOpen) item.classList.add('open');
  },

  newsletter: function(){
    var e = document.getElementById('nl-email');
    var m = document.getElementById('nl-msg');
    if(!e) return;
    if(!e.value||!e.value.includes('@')){
      if(m){m.textContent='Please enter a valid email.';m.style.color='var(--red)';}
      return;
    }
    if(m){m.textContent="✓ Subscribed! We'll notify you when rates move.";m.style.color='#22915F';}
    e.value='';
  },

  sendContact: function(){
    var n=document.getElementById('c-name'),e=document.getElementById('c-email'),
        msg=document.getElementById('c-msg'),out=document.getElementById('c-form-msg');
    if(!n||!e||!msg) return;
    if(!n.value||!e.value.includes('@')||!msg.value){
      if(out){out.textContent='Please fill in all required fields.';out.style.color='var(--red)';}
      return;
    }
    var rUrl = window.RPK && window.RPK.restUrl ? window.RPK.restUrl : '';
    var nonce = window.RPK && window.RPK.nonce ? window.RPK.nonce : '';
    if(rUrl){
      fetch(rUrl+'contact',{
        method:'POST',
        headers:{'Content-Type':'application/json','X-WP-Nonce':nonce},
        body:JSON.stringify({name:n.value,email:e.value,message:msg.value})
      }).catch(function(){});
    }
    if(out){out.textContent="✓ Message sent! We'll reply within 24 hours.";out.style.color='#22915F';}
    n.value='';e.value='';msg.value='';
    var s=document.getElementById('c-subj'); if(s)s.value='';
  },
};

/* ══════════════ BOOT ═══════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function(){
  // Re-read from window.RPK (set inline in index.php before this script)
  if(window.RPK){
    RATES = window.RPK.rates || RATES;
    AFF   = window.RPK.aff   || AFF;
    IMG   = window.RPK.imgUrl || IMG;
    if(window.RPK.custom && window.RPK.custom.defaultCurrency){
      selCur = window.RPK.custom.defaultCurrency;
    }
  }
  render(window.RPK ? (window.RPK.page||'home') : 'home');
});

})();
