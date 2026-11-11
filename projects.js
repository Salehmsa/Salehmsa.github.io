(function(){
  var U='Salehmsa';
  var URLS=[
    'https://salehmsa.github.io/demos/olist-mlops/',
    'https://salehmsa.github.io/demos/n8n-ai-data-analyst/',
    'https://salehmsa.github.io/demos/noortrade-agent/',
    'https://salehmsa.github.io/IT-Sales-Marketing-Intelligence/',
    'https://salehmsa.github.io/MIS-Project1-Analytics/dashboard/',
    'https://salehmsa.github.io/demos/saudi-supermarket-sales/',
    'https://salehmsa.github.io/Flight-Status-Data-Analysis/',
    'https://salehmsa.github.io/Customer-Trends-Data-Analysis/'
  ];
  var DEMOS={
    'olist-delay-prediction-mlops':'https://salehmsa.github.io/demos/olist-mlops/',
    'n8n-ai-data-analyst':'https://salehmsa.github.io/demos/n8n-ai-data-analyst/',
    'noortrade-agent-core':'https://salehmsa.github.io/demos/noortrade-agent/',
    'Saudi-Supermarket-Sales-PowerBI':'https://salehmsa.github.io/demos/saudi-supermarket-sales/',
    'MIS-Project1-Analytics':'https://salehmsa.github.io/MIS-Project1-Analytics/dashboard/'
  };
  function timeAgo(d){var days=(Date.now()-new Date(d))/86400000;if(days<1)return'Today';if(days<7)return Math.floor(days)+'d ago';if(days<30)return Math.floor(days/7)+'w ago';return Math.floor(days/30)+'mo ago';}
  function updateHeroCounter(n){var els=document.querySelectorAll('p,span,div,h3,h4,small,strong');for(var i=0;i<els.length;i++){var el=els[i];if(el.children.length===0&&el.textContent.trim()==='Projects'){var prev=el.previousElementSibling;if(prev&&/^\d+\+?$/.test(prev.textContent.trim())){prev.textContent=n+'+';return;}var par=el.parentElement;if(par){var kids=par.children;for(var j=0;j<kids.length;j++){if(kids[j]!==el&&/^\d+\+?$/.test(kids[j].textContent.trim())){kids[j].textContent=n+'+';return;}}}}}}
  function linkCards(){
    var sec=document.querySelector('#projects')||document.querySelector('[id*="project"]');
    if(!sec)return;
    // طريقة 1: article
    var found=Array.from(sec.querySelectorAll('article')).filter(function(a){return!a.closest('#github-live');});
    // طريقة 2: class يحتوي card
    if(found.length<4)found=Array.from(sec.querySelectorAll('[class*="card"],[class*="project"],[class*="item"]')).filter(function(a){return!a.closest('#github-live');});
    // طريقة 3: divs تحتوي h3/h4
    if(found.length<4){found=Array.from(sec.querySelectorAll('div')).filter(function(d){return d.querySelector('h2,h3,h4')&&!d.closest('#github-live')&&!d.id.includes('github')&&d.offsetWidth>150&&d.offsetWidth<window.innerWidth*0.7;});}
    var cards=found.slice(0,URLS.length);
    cards.forEach(function(card,i){
      if(!URLS[i]||card.dataset.linked)return;
      card.dataset.linked='1';
      var url=URLS[i];
      card.style.cursor='pointer';
      card.addEventListener('click',function(e){if(!e.target.closest('a,button'))window.open(url,'_blank');});
    });
  }
  function buildLive(){
    var sec=document.querySelector('#projects')||document.querySelector('[id*="project"]');
    if(!sec||document.getElementById('github-live'))return;
    var wrap=document.createElement('div');wrap.id='github-live';
    wrap.style.cssText='margin-top:56px;padding-top:40px;border-top:1px solid rgba(0,255,180,.12)';
    wrap.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:10px"><h3 style="font-size:1.1rem;font-weight:700;color:#fff;margin:0">&#128260; Live GitHub Projects <span id="ghc" style="font-size:.68rem;padding:2px 9px;border-radius:12px;background:rgba(0,255,180,.1);color:#00ffc3;font-weight:400;border:1px solid rgba(0,255,180,.18);vertical-align:middle"></span></h3><p style="font-size:.75rem;color:rgba(255,255,255,.3);margin:0">Auto-synced with every new repo</p></div><div id="ghg" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px"><p style="color:rgba(255,255,255,.3)">Loading...</p></div>';
    sec.appendChild(wrap);
    fetch('https://api.github.com/users/'+U+'/repos?sort=updated&per_page=20').then(function(r){return r.json();}).then(function(repos){var list=repos.filter(function(r){return!r.fork&&r.name.indexOf('.github.io')===-1;});updateHeroCounter(list.length);var ghc=document.getElementById('ghc');if(ghc)ghc.textContent=list.length+' repositories';var ghg=document.getElementById('ghg');if(!ghg)return;ghg.innerHTML=list.map(function(r){var durl=DEMOS[r.name]||(r.has_pages?'https://'+U.toLowerCase()+'.github.io/'+r.name+'/':'');var demo=durl?'<a href="'+durl+'" target="_blank" style="padding:4px 10px;border-radius:5px;font-size:.7rem;font-weight:600;background:#00ffc3;color:#000;text-decoration:none;margin-right:5px">&#9654; Demo</a>':'';var live=durl?'<span style="font-size:.58rem;padding:1px 5px;border-radius:3px;background:rgba(0,255,180,.15);color:#00ffc3;border:1px solid rgba(0,255,180,.18)">LIVE</span> ':'';var isNew=(Date.now()-new Date(r.created_at))<2592000000;var newB=isNew?'<span style="font-size:.58rem;padding:1px 5px;border-radius:3px;background:rgba(245,158,11,.15);color:#F59E0B">NEW</span>':'';var topics='';if(r.topics&&r.topics.length){topics='<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:2px">'+r.topics.slice(0,4).map(function(t){return'<span style="font-size:.62rem;padding:2px 6px;border-radius:9px;background:rgba(0,255,180,.07);color:rgba(0,255,180,.6);border:1px solid rgba(0,255,180,.12)">'+t+'</span>';}).join('')+'</div>';}return'<div onclick="if(!event.target.closest(\'a\'))window.open(\''+r.html_url+'\',\'_blank\')" style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:11px;padding:18px;display:flex;flex-direction:column;gap:9px;cursor:pointer" onmouseover="this.style.borderColor=\'rgba(0,255,180,.28)\'" onmouseout="this.style.borderColor=\'rgba(255,255,255,.07)\'"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:6px"><div style="font-size:.87rem;font-weight:600;color:#fff">&#128193; '+r.name.replace(/-/g,' ')+'</div><div style="display:flex;gap:4px;flex-shrink:0">'+live+newB+'</div></div><p style="font-size:.78rem;color:rgba(255,255,255,.42);line-height:1.55;flex:1;margin:0">'+(r.description||'<em style="color:rgba(255,255,255,.2)">No description</em>')+'</p>'+topics+'<div style="display:flex;align-items:center;justify-content:space-between;margin-top:5px"><span style="font-size:.68rem;color:rgba(255,255,255,.22)">'+timeAgo(r.updated_at)+'</span><div>'+demo+'<a href="'+r.html_url+'" target="_blank" style="padding:4px 10px;border-radius:5px;font-size:.7rem;border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.55);text-decoration:none">GitHub &#8599;</a></div></div></div>';}).join('');}).catch(function(){var g=document.getElementById('ghg');if(g)g.innerHTML='<p style="color:rgba(255,255,255,.3)">Could not load.</p>';});}
  function init(){linkCards();buildLive();}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
  setTimeout(linkCards,2000);
})();
