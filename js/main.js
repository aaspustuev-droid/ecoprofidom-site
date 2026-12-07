/* ============================================================
   ЭкоПрофиДом — скрипты лендинга (отдельный файл)
   ============================================================ */

/* ---------- Модалка «Что входит» ---------- */
var INC_DATA = {
  'inc-1': { t: 'БАРН-27 «Сканди»', p: '1 689 000 ₽', items: ['Свайно-винтовой фундамент','СИП-панели 174 мм','Мягкая кровля','Пластиковые окна','Входная дверь в подарок','Черновая отделка крыльца'] },
  'inc-2': { t: '«Солео» H-015', p: '1 720 000 ₽', items: ['Домокомплект из СИП-панелей','Наружные и внутренние стены','Черновой пол и потолок','Кровельная система','Рабочие чертежи','Можно собрать самим или с бригадой'] },
  'inc-3': { t: '«Урбан» / «Уваровка»', p: '2 900 000 ₽', items: ['Свайно-винтовой фундамент','СИП-панели с двухкамерными окнами','Мягкая кровля','Тамбур перед входом','Входная дверь в подарок','Черновая отделка'] },
  'inc-4': { t: '«Семейный» 70 м²', p: '2 854 000 ₽', items: ['Фундамент на винтовых сваях','СИП-панели 174 мм','Мягкая кровля','Тамбур 2,55 м²','Входная дверь в подарок','Черновая отделка крыльца'] },
  'inc-5': { t: '«Барнхаус» H-031', p: '3 900 000 ₽', items: ['Свайно-винтовой фундамент','Домокомплект из СИП-панелей','Мягкая кровля','Пластиковые окна','Входная дверь в подарок','Черновая отделка террасы'] },
  'inc-6': { t: '«Образцово» 167 м²', p: '4 348 000 ₽', items: ['Фундамент','СИП-панели + второй свет','Кровля и фасад','Окна и двери','Коммуникации по проекту','Доставка и монтаж'] },
  'inc-7': { t: '«Абрамовит» 109 м²', p: '3 100 000 ₽', items: ['Домокомплект из СИП-панелей','Наружные и внутренние стены','Межэтажное перекрытие','Кровельная система','Чертежи и проект бесплатно','Бригадный монтаж'] },
  'inc-8': { t: '«Комфорт» 96 м²', p: '3 780 000 ₽', items: ['Фундамент на винтовых сваях','СИП-панели 174 мм','Терраса 15,4 м² под общей крышей','Ванная и уборная раздельно','Входная дверь в подарок','Черновая отделка'] },
  'inc-9': { t: '«Мансардный» 128 м²', p: '4 863 000 ₽', items: ['Свайно-винтовой фундамент','СИП-панели, кровля из гибкой черепицы','Спальня на 1 этаже + 3 в мансарде','Кухня-гостиная 28 м²','Санузел на каждом этаже','Входная дверь в подарок'] }
};
function openInc(id){
  var d = INC_DATA[id]; if(!d) return;
  document.getElementById('inc-title').textContent = d.t;
  document.getElementById('inc-price').textContent = d.p;
  document.getElementById('inc-items').innerHTML = d.items.map(function(i){return '<li>'+i+'</li>';}).join('');
  document.getElementById('inc-modal').classList.add('open');
}
function closeInc(){ document.getElementById('inc-modal').classList.remove('open'); }

/* ---------- Галерея-слайдшоу ---------- */
var GALLERIES = {
  'barn27':    ['img/barn27/01.jpg','img/barn27/02.jpg','img/barn27/03.jpg','img/barn27/04.jpg','img/barn27/05.jpg','img/barn27/06.jpg','img/barn27/07.jpg'],
  'soleo':     ['img/soleo/01.webp','img/soleo/02.webp','img/soleo/03.webp','img/soleo/04.webp','img/soleo/05.webp','img/soleo/06.webp'],
  'urban':     ['img/urban/01.jpg','img/urban/02.jpg','img/urban/03.jpg'],
  'semeiny70': ['img/semeiny70/01.jpg','img/semeiny70/02.jpg','img/semeiny70/03.jpg','img/semeiny70/04.jpg','img/semeiny70/05.jpg','img/semeiny70/06.jpg'],
  'barnhouse': ['img/barnhouse/01.webp','img/barnhouse/02.webp','img/barnhouse/03.webp','img/barnhouse/04.webp','img/barnhouse/05.webp','img/barnhouse/06.webp','img/barnhouse/07.webp','img/barnhouse/08.webp'],
  'obraztsovo':['img/obraztsovo/01.jpg','img/obraztsovo/02.jpg','img/obraztsovo/03.jpg','img/obraztsovo/04.jpg','img/obraztsovo/05.jpg','img/obraztsovo/06.jpg','img/obraztsovo/07.jpg','img/obraztsovo/08.jpg','img/obraztsovo/09.jpg'],
  'abramovit': ['img/abramovit/01.jpg','img/abramovit/02.jpg','img/abramovit/03.jpg','img/abramovit/04.jpg','img/abramovit/05.jpg','img/abramovit/06.jpg','img/abramovit/07.jpg','img/abramovit/08.jpg','img/abramovit/09.jpg','img/abramovit/10.jpg'],
  'komfort96': ['img/komfort96/01.jpg','img/komfort96/02.jpg','img/komfort96/03.jpg','img/komfort96/04.jpg','img/komfort96/05.jpg'],
  'mansard128':['img/mansard128/01.jpg','img/mansard128/02.jpg','img/mansard128/03.jpg']
};
var GAL_TITLES = {
  'barn27':'БАРН-27 «Сканди»', 'soleo':'«Солео» H-015', 'urban':'«Урбан» / «Уваровка»',
  'semeiny70':'«Семейный» 70 м²', 'barnhouse':'«Барнхаус» H-031', 'obraztsovo':'«Образцово» 167 м²',
  'abramovit':'«Абрамовит» 109 м²', 'komfort96':'«Комфорт» 96 м²', 'mansard128':'«Мансардный» 128 м²'
};
var galCurrent=null, galIdx=0;
function openGallery(id){
  var list=GALLERIES[id]; if(!list) return;
  galCurrent=id; galIdx=0;
  document.getElementById('gal-title').textContent = GAL_TITLES[id];
  showGalleryImage();
  document.getElementById('gal-modal').classList.add('open');
}
function showGalleryImage(){
  var list=GALLERIES[galCurrent];
  document.getElementById('gal-img').src = list[galIdx];
  document.getElementById('gal-count').textContent = (galIdx+1) + ' / ' + list.length;
}
function galleryMove(d){
  if(!galCurrent) return;
  var list=GALLERIES[galCurrent];
  galIdx = (galIdx + d + list.length) % list.length;
  showGalleryImage();
}
function closeGallery(){ document.getElementById('gal-modal').classList.remove('open'); }

/* ---------- Мобильное меню ---------- */
function toggleMobileMenu(){
  document.getElementById('mm-menu').classList.toggle('open');
  document.getElementById('mm-overlay').classList.toggle('open');
}
function closeMobileMenu(){
  document.getElementById('mm-menu').classList.remove('open');
  document.getElementById('mm-overlay').classList.remove('open');
}
document.addEventListener('keydown', function(e){
  if(e.key==='Escape') closeMobileMenu();
});
document.addEventListener('keydown', function(e){
  if(!galCurrent) return;
  if(e.key==='Escape') closeGallery();
  if(e.key==='ArrowLeft') galleryMove(-1);
  if(e.key==='ArrowRight') galleryMove(1);
});

/* ---------- Слайд-фон hero ---------- */
var heroBg = document.getElementById('hero-bg');
if(heroBg){
  var hslides = heroBg.querySelectorAll('img');
  var hidx = 0;
  setInterval(function(){
    hslides.forEach(function(s, i){ s.classList.toggle('active', i === hidx); });
    hidx = (hidx + 1) % hslides.length;
  }, 5000);
}

/* ---------- Данные каталога и комплектаций ---------- */
var PROJECTS = [
  { key:'barn27',    title:'БАРН-27 «Сканди»',  area:42,   dims:'6 × 7 м',     floors:1,   beds:1,    price:1689000, priceNote:'тёплый контур · от производителя', incKey:'inc-1', slides:GALLERIES['barn27'] },
  { key:'soleo',     title:'«Солео» H-015',     area:56,   dims:'8 × 8 м',     floors:1,   beds:2,    price:1720000, priceNote:'домокомплект', incKey:'inc-2', slides:GALLERIES['soleo'] },
  { key:'urban',     title:'«Урбан» / «Уваровка»', area:77, dims:'7 × 7 м',   floors:1,   beds:3,    price:2900000, priceNote:'тёплый контур · акция', incKey:'inc-3', slides:GALLERIES['urban'] },
  { key:'semeiny70', title:'«Семейный» 70 м²',  area:70,   dims:'9,5 × 7 м',   floors:1,   beds:3,    price:2854000, priceNote:'тёплый контур', incKey:'inc-4', slides:GALLERIES['semeiny70'] },
  { key:'barnhouse', title:'«Барнхаус» H-031',  area:105,  dims:'8 × 13 м',    floors:1,   beds:3,    price:3900000, priceNote:'тёплый контур', incKey:'inc-5', slides:GALLERIES['barnhouse'] },
  { key:'obraztsovo',title:'«Образцово» 167 м²',area:167,  dims:'12 × 7,5 м',  floors:2,   beds:4,    price:4348000, priceNote:'комплектация «Гарант»', incKey:'inc-6', slides:GALLERIES['obraztsovo'] },
  { key:'abramovit', title:'«Абрамовит» 109 м²',area:109,  dims:'7 × 9 м',     floors:2,   beds:4,    price:3100000, priceNote:'домокомплект + монтаж', incKey:'inc-7', slides:GALLERIES['abramovit'] },
  { key:'komfort96', title:'«Комфорт» 96 м²',   area:96,   dims:'7,5 × 10,8 м', floors:1,  beds:'2–3', price:3780000, priceNote:'тёплый контур с террасой 15 м²', incKey:'inc-8', slides:GALLERIES['komfort96'] },
  { key:'mansard128',title:'«Мансардный» 128 м²',area:128, dims:'7,5 × 7,5 м', floors:'1,5 (мансарда)', beds:4, price:4863000, priceNote:'под крышей', incKey:'inc-9', slides:GALLERIES['mansard128'] }
];

var COMPLECTS = [
  { tag:'Старт', title:'Тёплый контур', gold:false, btnOutline:true,
    items:['Свайно-винтовой фундамент','СИП-панели 174 мм (пол, стены, кровля)','Мягкая кровля','Пластиковые окна со стеклопакетами','Входная дверь в подарок','Черновая отделка террасы и крыльца'],
    priceText:'от 2 400 000 ₽', priceNote:'дом 52 м², под крышей' },
  { tag:'Популярно', title:'Внешняя отделка', gold:true, btnOutline:false,
    items:['Всё из «Тёплого контура»','Облицовка фасада с вентилируемым зазором','Водостоки и подшивка свесов','Фасад готов — ничего красить не надо','7 цветов отделки в этой же цене','Черновой вариант крыльца и террасы'],
    priceText:'от 3 400 000 ₽', priceNote:'дом 89 м², готов снаружи' },
  { tag:'Максимум', title:'WhiteBox + коммуникации', gold:false, btnOutline:false,
    items:['Всё из «Внешней отделки»','Стены обшиты гипсокартоном','Электрика, вода, канализация','Водяной тёплый пол под стяжкой','Газовый или электрический котёл','Вам остаются обои, полы и мебель'],
    priceText:'от 4 700 000 ₽', priceNote:'дом 120 м², заезжай и живи' }
];

var FILTERS = [
  { group:null,  label:'Все',       test:null },
  { group:'area', label:'до 60 м²', test:function(p){ return p.area <= 60; } },
  { group:'area', label:'60–100 м²', test:function(p){ return p.area >= 60 && p.area <= 100; } },
  { group:'area', label:'100+ м²', test:function(p){ return p.area > 100; } }
];

var activeByGroup = { area:null };

function formatPrice(n){ return n.toLocaleString('ru-RU') + ' ₽'; }

function cardHtml(p){
  var slides = (GALLERIES[p.key] || p.slides || []).map(function(src, i){
    return '<img class="pr-slide' + (i===0 ? ' active' : '') + '" src="' + src + '" alt="' + p.title + '">';
  }).join('');
  var specs = [['Площадь', p.area + ' м²'],['Габариты', p.dims],['Этажей', p.floors],['Спален', p.beds]]
    .map(function(s){ return '<div><span>' + s[0] + '</span><b>' + s[1] + '</b></div>'; }).join('');
  return '<article class="pr-card">' +
    '<div class="pr-img" data-gallery="' + p.key + '" onclick="openGallery(\'' + p.key + '\')">' + slides + '<span class="gal-hint">&#128269; фото</span></div>' +
    '<div class="pr-body"><h3>' + p.title + '</h3>' +
    '<div class="pr-specs">' + specs + '</div>' +
    '<div class="pr-price">' + formatPrice(p.price) + '<small>' + p.priceNote + '</small></div>' +
    '<button class="inc-btn" onclick="openInc(\'' + p.incKey + '\')">Что входит</button></div></article>';
}

/* ---------- Рендер каталога, фильтров, комплектаций ---------- */
function currentFilters(){
  var list = [];
  Object.keys(activeByGroup).forEach(function(group){
    var idx = activeByGroup[group];
    if(idx != null) list.push(FILTERS[idx]);
  });
  return list;
}

function renderCatalog(filters){
  var grid = document.getElementById('cat-grid');
  var active = filters || currentFilters();
  var list = PROJECTS.filter(function(p){ return active.every(function(f){ return f.test(p); }); });
  grid.innerHTML = list.map(cardHtml).join('');
  initCoverSlides(grid);
  observeReveals(grid);
}

function initFilters(){
  var box = document.getElementById('cat-filters');
  box.innerHTML = FILTERS.map(function(f, i){
    return '<button type="button" class="cat-filter' + (i===0 ? ' active' : '') + '" data-idx="' + i + '">' + f.label + '</button>';
  }).join('');
  box.querySelectorAll('.cat-filter').forEach(function(btn){
    btn.addEventListener('click', function(){
      var idx = Number(btn.getAttribute('data-idx'));
      box.querySelectorAll('.cat-filter').forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      if(idx === 0){
        activeByGroup = { area:null };
      } else {
        activeByGroup[FILTERS[idx].group] = idx;
      }
      renderCatalog();
    });
  });
}

function renderComplects(){
  var box = document.getElementById('comp-grid');
  box.innerHTML = COMPLECTS.map(function(c){
    return '<div class="comp' + (c.gold ? ' gold' : '') + '">' +
      '<span class="tag">' + c.tag + '</span>' +
      '<h3>' + c.title + '</h3>' +
      '<ul>' + c.items.map(function(i){ return '<li>' + i + '</li>'; }).join('') + '</ul>' +
      '<div class="price">' + c.priceText + '<small>' + c.priceNote + '</small></div>' +
      '<a class="btn' + (c.btnOutline ? ' outline' : '') + '" href="#calc">Рассчитать</a></div>';
  }).join('');
  observeReveals(box);
}

/* ---------- Слайд-шоу обложек карточек (при наведении) ---------- */
function initCoverSlides(container){
  container.querySelectorAll('.pr-img').forEach(function(cover){
    var slides = cover.querySelectorAll('.pr-slide');
    if(slides.length < 2) return;
    var idx = 0;
    var timer = null;
    function start(){ if(timer) return; timer = setInterval(function(){
      slides.forEach(function(s, i){ s.classList.toggle('active', i === idx); });
      idx = (idx + 1) % slides.length;
    }, 1800); }
    function stop(){ if(timer){ clearInterval(timer); timer = null; } }
    cover.addEventListener('mouseenter', function(){ cover.classList.add('pr-cover-zoom'); start(); });
    cover.addEventListener('mouseleave', function(){ cover.classList.remove('pr-cover-zoom'); stop(); });
  });
}

/* ============================================================
   SCROLL REVEAL — плавное появление блоков при прокрутке
   ============================================================
   Селекторы — реальные классы без вложенных обёрток и дублей:
   section h2, .pr-card, .comp, .adv, .rev, .fact, .stat,
   .hero-card, .calc .btn.
   (section > .wrap убран: он скрывал всё содержимое секции и
   мешал внутренним блокам триггериться. .pr-price и .btn убраны:
   конфликтовали с родительскими .comp/.pr-card.)
   ============================================================ */
var revealObserver = null;
var autoSelectors = 'section h2, .pr-card, .comp, .adv, .rev, .fact, .stat, .hero-card, .calc .btn';

function markReveal(root){
  var container = root || document;
  container.querySelectorAll(autoSelectors).forEach(function(el){
    if(getComputedStyle(el).position === 'fixed') return;
    if(el.classList.contains('hero-bg') || el.closest('.hero-bg')) return;
    el.classList.add('reveal');
    el.style.removeProperty('--d');
  });
}

function observeReveals(root){
  markReveal(root);
  /* У пользователя включено reduced-motion — показываем всё сразу */
  if(matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches){
    (root || document).querySelectorAll('.reveal').forEach(function(el){ el.classList.add('visible'); });
    return;
  }
  if(!('IntersectionObserver' in window)){
    (root || document).querySelectorAll('.reveal').forEach(function(el){ el.classList.add('visible'); });
    return;
  }
  if(!revealObserver){
    revealObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  (root || document).querySelectorAll('.reveal:not(.visible)').forEach(function(el){
    if(el.style.getPropertyValue('--d') === ''){
      var siblings = el.parentNode ? el.parentNode.children : [];
      var i = 0;
      for(i=0;i<siblings.length;i++){ if(siblings[i]===el) break; }
      var delay = Math.min(i * 80, 600) / 1000;
      el.style.setProperty('--d', delay + 's');
    }
    /* Если блок уже в зоне видимости — показать сразу, не вешать observer.
       Это убирает «мигание» новых карточек при фильтрации каталога. */
    if(el.getBoundingClientRect().top < window.innerHeight){
      el.classList.add('visible');
    } else {
      revealObserver.observe(el);
    }
  });
}

/* ---------- Инициализация ---------- */
renderComplects();
initFilters();
renderCatalog();
observeReveals();

/* ---------- Форма расчёта ---------- */
var calcForm = document.getElementById('calc-form');
if(calcForm){
  calcForm.addEventListener('submit', function(e){
    e.preventDefault();
    var name = document.getElementById('f-name').value.trim();
    var phone = document.getElementById('f-phone').value.trim();
    var status = document.getElementById('calc-status');
    if(!name || !phone){
      status.textContent = 'Заполните имя и телефон, чтобы мы могли связаться.';
      status.className = 'calc-status error';
      return;
    }
    var area = document.getElementById('f-area').value.trim() || 'не указано';
    var kit = document.getElementById('f-kit').value;
    var comment = document.getElementById('f-comment').value.trim() || 'нет';
    var subject = encodeURIComponent('Заявка на расчёт дома — ' + name);
    var body = encodeURIComponent(
      'Имя: ' + name + '\n' +
      'Телефон: ' + phone + '\n' +
      'Площадь, м²: ' + area + '\n' +
      'Комплектация: ' + kit + '\n' +
      'Комментарий: ' + comment
    );
    status.textContent = 'Спасибо, ' + name + '! Открываем почтовый клиент для отправки заявки.';
    status.className = 'calc-status ok';
    window.location.href = 'mailto:info@ecoprofidom.ru?subject=' + subject + '&body=' + body;
  });
}