
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';document.body.classList.toggle('is-locked',on);}
  function close(){if(!d)return;d.classList.remove('is-open');if(b)b.setAttribute('aria-expanded','false');lock(false);}
  if(b&&d){b.addEventListener('click',function(){var open=d.classList.toggle('is-open');b.setAttribute('aria-expanded',open?'true':'false');lock(open);});
    d.addEventListener('click',function(e){if(e.target===d)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}

  /* конструктор заявки */
  var box=document.getElementById('req'); if(!box) return;
  var st={sort:'пиловочник',vol:60,len:'6 м',when:'завтра',pay:'безнал',from:'',to:''};
  function val(id){var el=document.getElementById(id);return el?el.value.trim():'';}
  function text(){
    var L=[];
    L.push('Здравствуйте! Нужен лесовоз.');
    L.push('Сортимент: '+st.sort+', объём примерно '+st.vol+' м³, длина '+st.len+'.');
    if(st.from) L.push('Забрать: '+st.from+'.');
    if(st.to) L.push('Привезти: '+st.to+'.');
    L.push('Когда: '+st.when+'. Оплата: '+st.pay+'.');
    L.push('Подскажите стоимость и свободную машину.');
    return L.join(' ');
  }
  function draw(){
    document.getElementById('req-vol').textContent=st.vol+' м³';
    document.getElementById('req-out').textContent=text();
    var tg=document.getElementById('req-tg');
    if(tg) tg.href='https://t.me/+375298114555';
    var vb=document.getElementById('req-vb');
    if(vb) vb.href='viber://chat?number=%2B375298114555';
  }
  box.addEventListener('click',function(e){
    var btn=e.target.closest('button'); if(!btn) return;
    var map=[['data-sort','sort'],['data-len','len'],['data-when','when'],['data-pay','pay']];
    for(var i=0;i<map.length;i++){
      var k=btn.getAttribute(map[i][0]);
      if(k!==null){
        st[map[i][1]]=k;
        btn.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false');});
        btn.setAttribute('aria-pressed','true');
        draw(); return;
      }
    }
    if(btn.id==='req-copy'){
      var t=text();
      var done=function(){var o=btn.textContent;btn.textContent='Скопировано';setTimeout(function(){btn.textContent=o;},1600);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done);}
      else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(err){}document.body.removeChild(ta);done();}
    }
  });
  var r=document.getElementById('req-range');
  if(r){r.addEventListener('input',function(){st.vol=Number(r.value);draw();});}
  ['req-from','req-to'].forEach(function(id){
    var el=document.getElementById(id);
    if(el) el.addEventListener('input',function(){st.from=val('req-from');st.to=val('req-to');draw();});
  });
  draw();
})();
