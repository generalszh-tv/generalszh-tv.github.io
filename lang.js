const pairs = [
  ["News", "Новости"],
  ["Matches", "Матчи"],
  ["Events", "Турниры"],
  ["Ranking", "Рейтинг"],
  ["🏆 Top 5 Players", "🏆 Топ-5 игроков"],
  ["Full list →", "Весь список →"],
  ["📅 Events", "📅 Турниры"],
  ["SOON", "СКОРО"],
  ["Coming soon", "Скоро будет"],
  ["Finished →", "Завершён →"],
  ["New season", "Новый сезон"],
  ["UPCOMING EVENT", "ПРЕДСТОЯЩИЙ ТУРНИР"],
  ["GZH Point League — Coming soon!", "GZH Point League — Скоро будет!"],
  ["Command & Conquer: Generals Zero Hour • New tournament is on the way", "Command & Conquer: Generals Zero Hour • Новый турнир уже в пути"],
  ["Command & Conquer: Generals Zero Hour • Coming soon", "Command & Conquer: Generals Zero Hour • Скоро будет"],
  ["Command & Conquer: Generals Zero Hour • Champion: at0m", "Command & Conquer: Generals Zero Hour • Чемпион: at0m"],
  ["📅 Upcoming Events — Generals Zero Hour TV", "📅 Предстоящие турниры — Generals Zero Hour TV"],
  ["🏆 Completed Events", "🏆 Завершённые турниры"],
  ["100 RUB →", "100 РУБ →"],
  ["LIVE EVENT", "ТЕКУЩИЙ ТУРНИР"],
  ["COMPLETED EVENT", "ЗАВЕРШЁННЫЙ ТУРНИР"],
  ["GZH Starter League Season 1 start!", "Старт GZH Starter League Season 1!"],
  ["GZH Starter League Season 1 — Completed!", "GZH Starter League Season 1 — Завершён!"],
  ["Command & Conquer: Generals Zero Hour • Prize pool: 100 RUB (Click to open bracket →)", "Command & Conquer: Generals Zero Hour • Призовой фонд: 100 руб. (Нажмите для просмотра сетки →)"],
  ["📰 Latest News", "📰 Последние новости"],
  ["All news →", "Все новости →"],
  ["📰 All News — Generals Zero Hour TV", "📰 Все новости — Generals Zero Hour TV"],
  ["📰 Grand Final: at0m wins GZH Starter League Season 1!", "📰 Гранд-финал: at0m становится чемпионом GZH Starter League Season 1!"],
  ["AHOTIK received a technical loss (0:5) in the Grand Final against at0m. Congratulations to at0m on becoming the first champion of GZH Starter League Season 1 and claiming the 100 RUB prize pool!", "Игрок AHOTIK получил техническое поражение (0:5) в Гранд-финале против at0m. Поздравляем at0m с победой на первом сезоне GZH Starter League и выигрышем призового фонда 100 руб.!"],
  ["📰 Semifinal & 3rd Place Match Results", "📰 Итоги полуфинала и матча за 3-е место"],
  ["ALTf4 received a technical loss (0:5) in both the semifinal against AHOTIK and the 3rd place match against w1sp. Thus, AHOTIK advances to the Grand Final, and w1sp takes 3rd place in GZH Starter League Season 1!", "Игрок ALTf4 получил техническое поражение (0:5) в полуфинале против AHOTIK, а также в матче за 3-е место против w1sp. Таким образом, AHOTIK выходит в Гранд-финал, а w1sp занимает 3-е место на GZH Starter League Season 1!"],
  ["📰 Match Result: at0m vs w1sp", "📰 Результат матча: at0m против w1sp"],
  ["The first match of the GZH Starter League ended in a victory for at0m! w1sp managed to take one map and put up a decent performance, but in the end, at0m proved to be the stronger player!", "Первый матч GZH Starter League завершился победой at0m! Игроку w1sp удалось забрать одну карту и показать достойную игру, но в итоге at0m оказался сильнее!"],
  ["📰 GZH Starter League season 1", "📰 Старт GZH Starter League Season 1"],
  ["It’s beginning! Four players will compete for the championship and for second place in the player rankings!", "Турнир начинается! Четыре игрока поборются за чемпионский титул и за второе место в рейтинге игроков!"],
  ["Dec 15", "15 дек"],
  ["Dec 12", "12 дек"],
  ["Dec 9", "9 дек"],
  ["Dec 6", "6 дек"],
  ["⚔️ Upcoming Matches", "⚔️ Предстоящие матчи"],
  ["No upcoming matches", "Предстоящих матчей пока нет"],
  ["📊 Recent Results", "📊 Недавние результаты"],
  ["📊 Completed Matches", "📊 Завершённые матчи"],
  ["Soon", "Скоро"],
  ["Finished", "Завершён"],
  ["Tech. Loss", "Тех. поражение"],
  ["← Back to home", "← Назад на главную"],
  ["← Back to ranking", "← Назад к рейтингу"],
  ["← Back to events", "← Назад к турнирам"],
  ["🏆 Full Player Ranking — Generals Zero Hour TV", "🏆 Полный рейтинг игроков — Generals Zero Hour TV"],
  ["By Points", "По поинтам"],
  ["By Rating", "По рейтингу"],
  ["By Winrate", "По винрейту"],
  ["Rating:", "Рейтинг:"],
  ["Winrate:", "Винрейт:"],
  ["Points:", "Очки:"],
  ["pts", "очк."],
  ["Russia • Command & Conquer: Generals Zero Hour", "Россия • Command & Conquer: Generals Zero Hour"],
  ["World Ranking (GZH)", "Мировой рейтинг (GZH)"],
  ["Ranking Points", "Рейтинговые очки"],
  ["Favorite Faction", "Любимая фракция"],
  ["🏆 Trophies: 0", "🏆 Трофеи: 0"],
  ["🏆 Trophies: 1 (🥇 Champion — GZH Starter League S1)", "🏆 Трофеи: 1 (🥇 Чемпион — GZH Starter League S1)"],
  ["Rating", "Рейтинг"],
  ["Winrate", "Винрейт"],
  ["📋 Match History & Schedule", "📋 История и расписание матчей"],
  ["No matches played yet", "Сыгранных матчей пока нет"],
  ["COMPLETED", "ЗАВЕРШЁН"],
  ["100 RUB", "100 РУБ"],
  ["Prize pool", "Призовой фонд"],
  ["Command & Conquer: Generals Zero Hour • Prize pool: 100 RUB • 4 Participants", "Command & Conquer: Generals Zero Hour • Призовой фонд: 100 руб. • 4 участника"],
  ["⚔️ Tournament Bracket", "⚔️ Турнирная сетка"],
  ["Semifinal #1", "Полуфинал №1"],
  ["Semifinal #2", "Полуфинал №2"],
  ["🏆 Grand Final", "🏆 Гранд-финал"],
  ["🥉 3rd Place Match", "🥉 Матч за 3-е место"],
  ["💰 Prize Distribution", "💰 Распределение призовых"],
  ["🥇 1st Place", "🥇 1-е место"],
  ["🥈 2nd Place", "🥈 2-е место"],
  ["🥉 3rd Place", "🥉 3-е место"],
  ["No prize", "Без призовых"],
  ["👥 Participants", "👥 Участники"],
  ["Rank #2", "Место #2"],
  ["Rank #3", "Место #3"],
  ["Rank #4", "Место #4"],
  ["Rank #5", "Место #5"],
  ["Grand Final • Tech. Loss", "Гранд-финал • Тех. поражение"],
  ["3rd Place Match • Tech. Loss", "Матч за 3-е место • Тех. поражение"],
  ["Semifinal #2 • Tech. Loss", "Полуфинал №2 • Тех. поражение"],
  ["Semifinal #1 • Finished", "Полуфинал №1 • Завершён"]
];

function setLang(lang) {
  localStorage.setItem('gzh_lang', lang);
  document.querySelectorAll('.l-btn').forEach(b => b.classList.toggle('act', b.dataset.lang === lang));
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while (node = walk.nextNode()) {
    const raw = node.nodeValue.trim();
    if (!raw) continue;
    if (node._idx === undefined) {
      for (let i = 0; i < pairs.length; i++) {
        if (raw === pairs[i][0] || raw === pairs[i][1]) { node._idx = i; break; }
      }
    }
    if (node._idx !== undefined) {
      node.nodeValue = node.nodeValue.replace(raw, pairs[node._idx][lang === 'ru' ? 1 : 0]);
    }
  }
  if (typeof sortRank === 'function') {
    const activeBtn = document.querySelector('#btnPts.act, #btnRat.act, #btnWin.act');
    if (activeBtn) {
      const m = activeBtn.id === 'btnRat' ? 'rating' : (activeBtn.id === 'btnWin' ? 'winrate' : 'points');
      sortRank(m);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setLang(localStorage.getItem('gzh_lang') || 'en');
});

(function initNewYear() {
  const logo = document.querySelector('.logo');
  if (logo) {
    const tree = document.createElement('span');
    tree.className = 'xmas-tree';
    tree.textContent = '🎄';
    tree.title = 'Happy New Year!';
    logo.appendChild(tree);
  }
  const box = document.createElement('div');
  box.className = 'snow-box';
  document.body.appendChild(box);
  for (let i = 0; i < 45; i++) {
    const f = document.createElement('div');
    f.className = 'flake';
    const size = (Math.random() * 4 + 2) + 'px';
    f.style.width = size;
    f.style.height = size;
    f.style.left = (Math.random() * 100) + 'vw';
    f.style.opacity = (Math.random() * 0.6 + 0.3).toFixed(2);
    f.style.animationDuration = (Math.random() * 6 + 5) + 's';
    f.style.animationDelay = (Math.random() * 5) + 's';
    box.appendChild(f);
  }
})();

(function initSocialsAndViews() {
  const tg = document.querySelector('.sb.tg');
  if (tg) tg.remove();

  const ds = document.querySelector('.sb.ds');
  if (ds) {
    ds.href = 'https://discord.gg';
    ds.target = '_blank';
    ds.rel = 'noopener noreferrer';
    ds.style.display = 'inline-flex';
    ds.style.alignItems = 'center';
    ds.style.gap = '6px';
    ds.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg><span>Discord</span>';
  }

  const soc = document.querySelector('.soc');
  if (soc) {
    const badge = document.createElement('div');
    badge.className = 'views-badge';
    const isRu = (localStorage.getItem('gzh_lang') || 'en') === 'ru';
    badge.innerHTML = '<span>👁 ' + (isRu ? 'Просмотры:' : 'Views:') + '</span><b id="vCount">...</b>';
    soc.insertBefore(badge, soc.firstChild);

    fetch('https://counterapi.dev')
      .then(r => r.json())
      .then(data => {
        const el = document.getElementById('vCount');
        if (el && data && typeof data.count !== 'undefined') el.textContent = data.count;
      })
      .catch(() => {
        const el = document.getElementById('vCount');
        if (el) el.textContent = '1';
      });
  }
})();
