(function(){
  var C = window.CASA;
  var esc = function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');};
  function B(o){ return '<span class="it">'+o.it+'</span><span class="en">'+o.en+'</span>'; }
  function wa(text){ return 'https://wa.me/'+C.whatsapp+(text?('?text='+encodeURIComponent(text)):''); }

  var hero =
    '<header class="hero" id="top">'+
      '<div class="hero__bg" style="background-image:url(\''+C.hero.image+'\')"></div>'+
      '<div class="hero__scrim"></div>'+
      '<div class="hero__bar">'+
        '<span class="hero__logo">'+esc(C.name)+'</span>'+
        '<div class="lang">'+
          '<button id="langIt" onclick="setLang(\'it\')">IT</button>'+
          '<button id="langEn" onclick="setLang(\'en\')">EN</button>'+
        '</div>'+
      '</div>'+
      '<div class="hero__body">'+
        '<div class="hero__sup">'+B(C.place)+'</div>'+
        '<h1 class="hero__h1">'+B(C.hero.title)+'<br><em>'+B(C.hero.titleEm)+'</em></h1>'+
        '<p class="hero__lead">'+B(C.hero.lead)+'</p>'+
        '<div class="hero__nav">'+
          '<a href="#arrivo"><span class="it">Arrivo e Wi-Fi</span><span class="en">Arrival & Wi-Fi</span></a>'+
          '<a href="#vivere"><span class="it">La casa</span><span class="en">The house</span></a>'+
          '<a href="#godersi"><span class="it">Monferrato</span><span class="en">Monferrato</span></a>'+
          '<a href="#esperienze"><span class="it">Esperienze</span><span class="en">Experiences</span></a>'+
        '</div>'+
      '</div>'+
    '</header>';

  var nav =
    '<nav class="topnav"><div class="topnav__inner">'+
      '<a href="#arrivo"><span class="it">Arrivo</span><span class="en">Arrival</span></a>'+
      '<a href="#wifi">Wi-Fi</a>'+
      '<a href="#vivere"><span class="it">La casa</span><span class="en">House</span></a>'+
      '<a href="#differenziata"><span class="it">Rifiuti</span><span class="en">Waste</span></a>'+
      '<a href="#checkout">Check-out</a>'+
      '<a href="#intorno"><span class="it">Intorno</span><span class="en">Nearby</span></a>'+
      '<a href="#godersi"><span class="it">Monferrato</span><span class="en">Monferrato</span></a>'+
      '<a href="#esperienze"><span class="it">Esperienze</span><span class="en">Experiences</span></a>'+
      '<a href="#contatti"><span class="it">Contatti</span><span class="en">Contacts</span></a>'+
    '</div></nav>';

  var quick =
    '<div class="quick">'+
      '<a class="qbtn" href="#wifi"><span class="qi">📶</span><span class="qt">Wi-Fi</span></a>'+
      '<a class="qbtn" href="#checkout"><span class="qi">🕙</span><span class="qt">Check-out</span></a>'+
      '<a class="qbtn qbtn--wa" href="'+wa('')+'" target="_blank" rel="noopener"><span class="qi">💬</span><span class="qt"><span class="it">Scrivimi</span><span class="en">Message</span></span></a>'+
      '<a class="qbtn qbtn--sos" href="#contatti"><span class="qi">🚨</span><span class="qt"><span class="it">Emergenze</span><span class="en">Emergency</span></span></a>'+
    '</div>';

  var arrivalCards = C.arrival.cards.map(function(c){
    var link = c.link ? '<a href="'+c.link.url+'" target="_blank" rel="noopener">'+B(c.link.label)+'</a>' : '';
    return '<div class="card '+(c.style||'')+'"><span class="card__icon">'+c.icon+'</span>'+
           '<h3>'+B(c.title)+'</h3><p>'+B(c.body)+'</p>'+link+'</div>';
  }).join('');
  var arrivo =
    '<section class="sec" id="arrivo">'+
      '<div class="eyebrow"><span class="it">Prima di arrivare</span><span class="en">Before you arrive</span></div>'+
      '<h2 class="sec__h"><span class="it">L\'<em>arrivo</em></span><span class="en">Your <em>arrival</em></span></h2>'+
      '<p class="prose">'+B(C.arrival.intro)+'</p>'+
      '<div class="g2">'+arrivalCards+'</div>'+
    '</section><hr class="hrule">';

  var wifi =
    '<section class="sec" id="wifi">'+
      '<div class="eyebrow">Wi-Fi</div>'+
      '<h2 class="sec__h"><span class="it">Connessione</span><span class="en">Connection</span></h2>'+
      '<p class="prose">'+B(C.wifi.intro)+'</p>'+
      '<div class="wifi">'+
        '<span class="wifi__tag">'+esc(C.name)+' — Wi-Fi</span>'+
        '<div class="wifi__fields">'+
          '<div class="wifi__field"><small><span class="it">Rete</span><span class="en">Network</span></small><strong>'+esc(C.wifi.network)+'</strong></div>'+
          '<div class="wifi__field"><small>Password</small><strong>'+esc(C.wifi.password)+'</strong></div>'+
        '</div>'+
        '<p class="wifi__note">'+B(C.wifi.note)+'</p>'+
        '<button class="btn-copy" onclick="copyWifi()">⎘ &nbsp;<span class="it">Copia password</span><span class="en">Copy password</span></button>'+
      '</div>'+
    '</section><hr class="hrule">';

  var blocks = C.houseBlocks.map(function(b){
    var items = b.items.map(function(it){
      return '<div class="hitem"><div class="hitem__icon">'+it.icon+'</div><div>'+
             '<div class="hitem__title">'+B(it.title)+'</div>'+
             '<div class="hitem__body">'+B(it.body)+'</div></div></div>';
    }).join('');
    return '<div class="hblock hblock--'+b.kind+'"><div class="hblock__head">'+
           '<span class="hblock__head-icon">'+b.icon+'</span>'+
           '<span class="hblock__head-label">'+B(b.label)+'</span>'+
           '<span class="hblock__head-sub">'+B(b.sub)+'</span></div>'+items+'</div>';
  }).join('');
  var vivere =
    '<section class="sec" id="vivere">'+
      '<div class="eyebrow"><span class="it">Dentro casa</span><span class="en">Inside the house</span></div>'+
      '<h2 class="sec__h"><span class="it">Come funziona <em>tutto</em></span><span class="en">How <em>everything</em> works</span></h2>'+
      '<p class="prose">'+B(C.houseIntro)+'</p>'+blocks+
    '</section><hr class="hrule">';

  var outRows = C.waste.outRows.map(function(r){
    return '<div class="diff__row"><div class="diff__icon">'+r.icon+'</div>'+
           '<div class="diff__type">'+B(r.type)+'</div>'+
           '<div class="diff__when">'+B(r.when)+'</div></div>';
  }).join('');
  var waste =
    '<section class="sec" id="differenziata">'+
      '<div class="eyebrow"><span class="it">Raccolta differenziata</span><span class="en">Waste sorting</span></div>'+
      '<h2 class="sec__h"><span class="it">I <em>rifiuti</em></span><span class="en">Waste <em>guide</em></span></h2>'+
      '<p class="prose">'+B(C.waste.intro)+'</p>'+
      '<div class="note">'+B(C.waste.checkoutNote)+'</div>'+
      '<div class="diff">'+
        '<div class="diff__row" style="grid-template-columns:1fr"><div class="diff__header">'+B(C.waste.outHeader)+'</div></div>'+
        outRows+
        '<div class="diff__row" style="grid-template-columns:1fr"><div class="diff__header">'+B(C.waste.inHeader)+'</div></div>'+
        '<div class="diff__row"><div class="diff__icon">♻️</div><div class="diff__type wide">'+B(C.waste.inText)+'</div></div>'+
      '</div>'+
    '</section><hr class="hrule">';

  var steps = C.checkout.steps.map(function(s){
    return '<div class="step"><div class="step__n"></div><div class="step__body"><b>'+B(s.t)+'</b><span>'+B(s.s)+'</span></div></div>';
  }).join('');
  var checkout =
    '<section class="sec" id="checkout">'+
      '<div class="eyebrow"><span class="it">Prima di partire</span><span class="en">Before you leave</span></div>'+
      '<h2 class="sec__h">'+B(C.checkout.title)+' <em>'+B(C.checkout.titleEm)+'</em></h2>'+
      '<p class="prose">'+B(C.checkout.intro)+'</p>'+
      '<div class="checklist">'+steps+'</div>'+
    '</section><hr class="hrule">';

  var pratici = C.nearby.map(function(p){
    return '<div class="pcard"'+(p.wide?' style="grid-column:1/-1"':'')+'>'+
           '<span class="pcard__icon">'+p.icon+'</span><h3>'+B(p.title)+'</h3>'+
           '<p>'+B(p.body)+'</p>'+
           (p.maps?'<a href="'+p.maps+'" target="_blank" rel="noopener">Maps</a>':'')+'</div>';
  }).join('');
  var intorno =
    '<section class="sec" id="intorno">'+
      '<div class="eyebrow"><span class="it">Nei dintorni</span><span class="en">Nearby essentials</span></div>'+
      '<h2 class="sec__h"><span class="it">Cosa vi <em>puo servire</em></span><span class="en">What you <em>might need</em></span></h2>'+
      '<p class="prose">'+B(C.nearbyIntro)+'</p>'+
      '<div class="pratici">'+pratici+'</div>'+
    '</section><hr class="hrule">';

  var cats = C.monferratoCats.map(function(c){
    return '<button data-key="'+esc(c.key)+'" onclick="setCat(\''+esc(c.key)+'\',this)"'+(c.key==='Tutto'?' class="on"':'')+'>'+B(c.label)+'</button>';
  }).join('');
  var places = C.places.map(function(p){
    return '<article class="gcard" data-cat="'+esc(p.cat)+'" data-s="'+esc(p.s)+'">'+
           '<div class="gcard__meta"><span class="gcard__cat">'+esc(p.cat)+'</span><span class="gcard__loc">'+esc(p.loc)+'</span></div>'+
           '<h3>'+esc(p.name)+'</h3><p>'+B(p.desc)+'</p>'+
           (p.maps?'<a href="'+p.maps+'" target="_blank" rel="noopener">Maps</a>':'')+'</article>';
  }).join('');
  var godersi =
    '<section class="sec" id="godersi">'+
      '<div class="eyebrow"><span class="it">Fuori casa</span><span class="en">Out and about</span></div>'+
      '<h2 class="sec__h"><span class="it">Godersi il <em>Monferrato</em></span><span class="en">Enjoy the <em>Monferrato</em></span></h2>'+
      '<p class="prose">'+B(C.monferratoIntro)+'</p>'+
      '<div class="guide-bar">'+
        '<div class="gsearch"><span class="gsearch__ico">⌕</span><input id="gsearch" oninput="filterGuide()"></div>'+
        '<div class="gcats">'+cats+'</div>'+
      '</div>'+
      '<div class="gplaces" id="gplaces">'+places+'<div class="gempty" id="gempty" style="display:none"><span class="it">Nessun risultato.</span><span class="en">No results.</span></div></div>'+
    '</section><hr class="hrule">';

  var exps = C.experiences.map(function(e){
    var foot = e.featured
      ? '<div class="exp-card__foot"><a href="'+wa(e.waText)+'" target="_blank" rel="noopener"><div class="exp-cta-dot">💬</div><span class="it">Chiedi a Silvia</span><span class="en">Ask Silvia</span></a></div>'
      : '<div class="exp-card__foot"><a href="'+wa(e.waText)+'" target="_blank" rel="noopener"><span class="it">Chiedi a Silvia</span><span class="en">Ask Silvia</span></a></div>';
    return '<div class="exp-card'+(e.featured?' exp-card--feat':'')+'"><div class="exp-card__body">'+
           '<span class="exp-card__icon">'+e.icon+'</span>'+
           '<span class="exp-card__tag">'+B(e.tag)+'</span>'+
           '<h3>'+B(e.title)+'</h3><p>'+B(e.desc)+'</p></div>'+foot+'</div>';
  }).join('');
  var esperienze =
    '<section class="sec" id="esperienze">'+
      '<div class="eyebrow"><span class="it">Solo per voi</span><span class="en">Just for you</span></div>'+
      '<h2 class="sec__h"><span class="it">Esperienze <em>esclusive</em></span><span class="en"><em>Exclusive</em> experiences</span></h2>'+
      '<div class="exp-intro"><span class="exp-intro__tag">'+B(C.experiencesIntro.tag)+'</span>'+
        '<h3>'+B(C.experiencesIntro.title)+'</h3><p>'+B(C.experiencesIntro.body)+'</p></div>'+
      '<div class="exp-grid">'+exps+'</div>'+
    '</section><hr class="hrule">';

  var ecards = C.emergencyCards.map(function(c){
    return '<div class="ccard"><span class="ccard__icon">'+c.icon+'</span><h3>'+B(c.title)+'</h3>'+
           '<p>'+B(c.body)+'</p><a href="tel:'+c.tel+'">'+B(c.label)+'</a></div>';
  }).join('');
  var contatti =
    '<section class="sec" id="contatti">'+
      '<div class="eyebrow"><span class="it">Contatti</span><span class="en">Contacts</span></div>'+
      '<h2 class="sec__h"><span class="it">Sono <em>qui</em></span><span class="en">I\'m <em>here</em></span></h2>'+
      '<p class="prose">'+B(C.contactsIntro)+'</p>'+
      '<div class="contacts">'+
        '<div class="contact-hero"><div><h3>'+esc(C.contactHero.name)+'</h3><p>'+B(C.contactHero.body)+'</p></div>'+
          '<a href="'+wa('')+'" target="_blank" rel="noopener">WhatsApp →</a></div>'+
        ecards+
      '</div>'+
    '</section>';

  var footer =
    '<footer class="footer"><span class="footer__name">'+esc(C.name)+'</span>'+
    '<span class="footer__sub">'+esc(C.place.it.replace(/·.*/,'').trim())+' · '+esc(C.brand)+'</span></footer>';

  document.getElementById('app').innerHTML =
    hero + nav + quick + '<div class="page">' + arrivo + wifi + vivere + waste + checkout + intorno + godersi + esperienze + contatti + footer + '</div>';

  window.setLang = function(l){
    document.documentElement.className = l;
    document.documentElement.lang = l;
    try{ localStorage.setItem('lang', l); }catch(e){}
    var bi=document.getElementById('langIt'), be=document.getElementById('langEn');
    if(bi&&be){ bi.classList.toggle('on',l==='it'); be.classList.toggle('on',l==='en'); }
    var gs=document.getElementById('gsearch');
    if(gs) gs.placeholder = (l==='en'?C.searchPlaceholder.en:C.searchPlaceholder.it);
  };
  var saved; try{ saved=localStorage.getItem('lang'); }catch(e){}
  var initial = saved || ((navigator.language||'it').toLowerCase().indexOf('it')===0 ? 'it' : 'en');
  setLang(initial);

  window.copyWifi = function(){
    var pw = C.wifi.password;
    var done = function(){ showToast(document.documentElement.classList.contains('en')?'Password copied':'Password copiata'); };
    var fail = function(){ showToast((document.documentElement.classList.contains('en')?'Copy manually: ':'Copia a mano: ')+pw); };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(pw).then(done).catch(function(){ legacyCopy(pw)?done():fail(); });
    } else { legacyCopy(pw)?done():fail(); }
  };
  function legacyCopy(text){
    try{
      var ta=document.createElement('textarea'); ta.value=text;
      ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta);
      ta.focus(); ta.select(); var ok=document.execCommand('copy'); document.body.removeChild(ta); return ok;
    }catch(e){ return false; }
  }
  var toastT;
  function showToast(msg){
    var t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
    clearTimeout(toastT); toastT=setTimeout(function(){ t.classList.remove('show'); },2200);
  }

  var activeCat='Tutto';
  window.setCat=function(c,btn){
    activeCat=c;
    document.querySelectorAll('.gcats button').forEach(function(b){b.classList.remove('on');});
    btn.classList.add('on'); filterGuide();
  };
  window.filterGuide=function(){
    var gs=document.getElementById('gsearch');
    var q=(gs?gs.value:'').toLowerCase().trim();
    var shown=0;
    document.querySelectorAll('.gcard').forEach(function(card){
      var catOk = activeCat==='Tutto' || card.dataset.cat===activeCat;
      var textOk = !q || card.dataset.s.indexOf(q)>=0 || card.textContent.toLowerCase().indexOf(q)>=0;
      var vis = catOk && textOk; card.style.display = vis?'flex':'none'; if(vis) shown++;
    });
    var e=document.getElementById('gempty'); if(e) e.style.display = shown? 'none':'block';
  };

  if('IntersectionObserver' in window){
    var navLinks=document.querySelectorAll('.topnav__inner a');
    document.querySelectorAll('section[id]').forEach(function(s){
      new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(!e.isIntersecting) return;
          navLinks.forEach(function(a){a.classList.remove('on');});
          var a=document.querySelector('.topnav__inner a[href="#'+e.target.id+'"]'); if(a)a.classList.add('on');
        });
      },{rootMargin:'-36% 0px -60%'}).observe(s);
    });
  }

  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  }
})();
