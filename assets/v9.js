/* Вариант 9 «Сказки у очага»: лебеди на Алтын-Кёле рассказывают сказки, на дне озера спрятано золото */
(() => {
  const say = (m, ms) => window.altSay ? window.altSay(m, ms) : null;
  const LINES = [
    'Лебеди помнят: в голодный год охотник бросил в это озеро золото — и озеро стало Алтын-Кёлем.',
    'Катунь догоняла Бию через скалы и пороги — и под Бийском они слились в Обь.',
    'Сартакпай пускал стрелы, и реки шли за ними сквозь горы.',
    'К Белухе — Уч-Сюмер — подходят тихо: гора не любит шума.',
  ];
  let li = 0;
  document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero9'); if (!hero) return;
    const act = (el, fn) => { el.addEventListener('click', fn); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); };
    hero.querySelectorAll('.swan').forEach(sw => act(sw, () => {
      sw.classList.remove('glide'); void sw.getBoundingClientRect(); sw.classList.add('glide');
      say('🦢 ' + LINES[li++ % LINES.length], 4600);
    }));
    const gold = hero.querySelector('.gold');
    if (gold) act(gold, () => {
      gold.classList.remove('found'); void gold.getBoundingClientRect(); gold.classList.add('found');
      let first = false; try { first = !localStorage.getItem('alt9_gold'); localStorage.setItem('alt9_gold', '1'); } catch (e) {}
      say(first ? '✨ Вы нашли золото Алтын-Кёля! Промокод АЛТЫН — −5% на первый заказ' : '✨ Золото Алтын-Кёля на месте. Промокод АЛТЫН — −5% на первый заказ', 5200);
      const hint = hero.querySelector('.gold-hint'); if (hint) hint.textContent = '✦ Золото найдено — промокод АЛТЫН';
    });
  });
})();
