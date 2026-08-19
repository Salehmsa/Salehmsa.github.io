(function(){
  var U='Salehmsa';

  // ── 1. ربط البطاقات الأربع الثابتة بالمشاريع ─────────────────────────────
  var CARD_LINKS={
    'Sales Analytics Dashboard':
      'https://salehmsa.github.io/Africa-Sales-Analytics-FY2022/',
    'Business Analytics with SQL':
      'https://github.com/Salehmsa/Customer-Trends-Data-Analysis',
    'Python Data Analysis Project':
      'https://salehmsa.github.io/Flight-Status-Data-Analysis/',
    'Machine Learning Prediction Project':
      'https://github.com/Salehmsa/Salary-Prediction-Using-ML'
  };

  function linkStaticCards(){
    document.querySelectorAll('h1,h2,h3,h4,h5').forEach(function(h){
      var title=h.textContent.trim();
      if(!CARD_LINKS[title]) return;
      var url=CARD_LINKS[title];

      // أضف أيقونة ↗ للعنوان
      h.style.cursor='pointer';
      h.title='Click to open project';
      h.innerHTML=h.innerHTML+
        '<span style="font-size:.65em;opacity:.45;margin-left:6px;font-weight:400">↗</span>';
      h.addEventListener('click',function(){window.open(url,'_blank');});

      // اجعل كارد المشروع كاملاً قابل للضغط
      var card=h;
      for(var i=0;i<5;i++){
        var p=card.parentElement;
        if(!p||p.tagName==='SECTION'||p.tagName==='MAIN'||
           p===document.body)break;
        card=p;
        // إذا الحاوية تبدو كبيرة جداً (أعرض من 70% الشاشة) نتوقف
        if(card.offsetWidth>window.innerWidth*0.7)break;
      }
      if(card&&card!==h){
        card.style.cursor='pointer';
        card.addEventListener('click',function(e){
          if(!e.target.closest('a,button')){window.open(url,'_blank');}
        });
        card.addEventListener('mouseover',function(){
          this.style.transform='translateY(-4px)';
          this.style.transition='transform .2s';
        });
        card.addEventListener('mouseout',function(){
          this.style.transform='';
        });
      }
    });
  }

  // ── 2. تحديث عداد Projects في الـ hero ───────────────────────────────────
  function updateHeroCounter(count){
    var els=document.querySelectorAll('p,span,div,h3,h4,small,strong');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.children.length===0&&el.textContent.trim()==='Projects'){
        var prev=el.previousElementSibling;
        if(prev&&/^\d+\+?$/.test(prev.textContent.trim())){
          prev.textContent=count+'+';return;
        }
        var par=el.parentElement;
        if(par){
          var kids=par.children;
          for(var j=0;j<kids.length;j++){
            if(kids[j]!==el&&/^\d+\+?$/.test(kids[j].textContent.trim())){
              kids[j].textContent=count+'+';return;
            }
          }
        }
      }
    }
  }

  // ── 3. قسم Live GitHub Projects ───────────────────────────────────────────
  function timeAgo(d){
    var days=(Date.now()-new Date(d))/86400000;
    if(days<1)return'Today';
    if(days<7)return Math.floor(days)+'d ago';
    if(days<30)return Math.floor(days/7)+'w ago';
    return Math.floor(days/30)+'mo ago';
  }

  function buildLiveSection(){
    var sec=document.querySelector('#projects')||
      document.querySelector('[id*="project"]');
    if(!sec)return;

    var wrap=document.createElement('div');
    wrap.id='github-live';
    wrap.style.cssText='margin-top:56px;padding-top:40px;border-top:1px solid rgba(0,255,180,.12)';
    wrap.innerHTML=
      '<div style="display:flex;align-items:center;justify-content:space-between;'+
        'margin-bottom:24px;flex-wrap:wrap;gap:10px">'+
        '<h3 style="font-size:1.1rem;font-weight:700;color:#fff;margin:0">'+
          '&#128260; Live GitHub Projects '+
          '<span id="ghc" style="font-size:.68rem;padding:2px 9px;border-radius:12px;'+
          'background:rgba(0,255,180,.1);color:#00ffc3;font-weight:400;'+
          'border:1px solid rgba(0,255,180,.18);vertical-align:middle"></span>'+
        '</h3>'+
        '<p style="font-size:.75rem;color:rgba(255,255,255,.3);margin:0">'+
          'Auto-synced &mdash; updates with every new repo</p>'+
      '</div>'+
      '<div id="ghg" style="display:grid;'+
        'grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px">'+
        '<p style="color:rgba(255,255,255,.3)">Loading...</p>'+
      '</div>';
    sec.appendChild(wrap);

    fetch('https://api.github.com/users/'+U+'/repos?sort=updated&per_page=20')
    .then(function(r){return r.json();})
    .then(function(repos){
      var list=repos.filter(function(r){
        return !r.fork&&r.name.toLowerCase().indexOf('.github.io')===-1;
      });

      updateHeroCounter(list.length);

      var ghc=document.getElementById('ghc');
      if(ghc)ghc.textContent=list.length+' repositories';

      var ghg=document.getElementById('ghg');
      if(!ghg)return;

      ghg.innerHTML=list.map(function(r){
        var demo=r.has_pages
          ?'<a href="https://'+U.toLowerCase()+'.github.io/'+r.name+'/" '+
            'target="_blank" style="padding:4px 10px;border-radius:5px;'+
            'font-size:.7rem;font-weight:600;background:#00ffc3;color:#000;'+
            'text-decoration:none;margin-right:5px">&#9654; Demo</a>'
          :'';
        var live=r.has_pages
          ?'<span style="font-size:.58rem;padding:1px 5px;border-radius:3px;'+
            'background:rgba(0,255,180,.15);color:#00ffc3;'+
            'border:1px solid rgba(0,255,180,.18)">LIVE</span> '
          :'';
        var isNew=(Date.now()-new Date(r.created_at))<2592000000;
        var newB=isNew
          ?'<span style="font-size:.58rem;padding:1px 5px;border-radius:3px;'+
            'background:rgba(245,158,11,.15);color:#F59E0B">NEW</span>'
          :'';
        var topics='';
        if(r.topics&&r.topics.length){
          topics='<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:2px">'+
            r.topics.slice(0,4).map(function(t){
              return'<span style="font-size:.62rem;padding:2px 6px;border-radius:9px;'+
                'background:rgba(0,255,180,.07);color:rgba(0,255,180,.6);'+
                'border:1px solid rgba(0,255,180,.12)">'+t+'</span>';
            }).join('')+'</div>';
        }
        return'<div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);'+
          'border-radius:11px;padding:18px;display:flex;flex-direction:column;gap:9px"'+
          ' onmouseover="this.style.borderColor=\'rgba(0,255,180,.28)\'"'+
          ' onmouseout="this.style.borderColor=\'rgba(255,255,255,.07)\'"'+
          ' style="cursor:pointer"'+
          ' onclick="if(!event.target.closest(\'a\'))window.open(\''+r.html_url+'\',\'_blank\')"'+
          '>'+
          '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:6px">'+
            '<div style="font-size:.87rem;font-weight:600;color:#fff">&#128193; '+
              r.name.replace(/-/g,' ')+'</div>'+
            '<div style="display:flex;gap:4px;flex-shrink:0">'+live+newB+'</div>'+
          '</div>'+
          '<p style="font-size:.78rem;color:rgba(255,255,255,.42);line-height:1.55;flex:1;margin:0">'+
            (r.description||'<em style="color:rgba(255,255,255,.2)">No description</em>')+
          '</p>'+
          topics+
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:5px">'+
            '<span style="font-size:.68rem;color:rgba(255,255,255,.22)">'+timeAgo(r.updated_at)+'</span>'+
            '<div>'+demo+
              '<a href="'+r.html_url+'" target="_blank"'+
              ' style="padding:4px 10px;border-radius:5px;font-size:.7rem;'+
              'border:1px solid rgba(255,255,255,.12);'+
              'color:rgba(255,255,255,.55);text-decoration:none">GitHub &#8599;</a>'+
            '</div>'+
          '</div>'+
        '</div>';
      }).join('');
    })
    .catch(function(){
      var g=document.getElementById('ghg');
      if(g)g.innerHTML='<p style="color:rgba(255,255,255,.3)">Could not load repositories.</p>';
    });
  }

  // ── INIT ──────────────────────────────────────────────────────────────────
  function init(){
    linkStaticCards();
    buildLiveSection();
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',init);
  }else{init();}
})();
