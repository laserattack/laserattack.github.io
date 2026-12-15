(() => {
  const container = document.getElementById('post-activity');
  const dates = JSON.parse(document.getElementById('post-activity-dates').textContent);
  const counts = new Map();
  dates.forEach(date => counts.set(date, (counts.get(date) || 0) + 1));

  const now = new Date();
  const end = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const dayLength = 86400000;
  const start = end - 364 * dayLength;
  const weekday = new Date(start).getUTCDay();
  const days = Array.from({ length: 365 }, (_, offset) => {
    const date = new Date(start + offset * dayLength);
    const key = date.toISOString().slice(0, 10);
    return { date, key, count: counts.get(key) || 0 };
  });
  const maximum = Math.max(1, ...days.map(day => day.count));
  const grid = container.querySelector('.post-activity-grid');
  grid.style.gridTemplateColumns = `max-content repeat(${Math.ceil((weekday + days.length) / 7)}, 11px)`;

  [['Mon', 3], ['Wed', 5], ['Fri', 7]].forEach(([label, row]) => {
    const element = document.createElement('span');
    element.className = 'post-activity-weekday';
    element.style.gridRow = row;
    element.textContent = label;
    grid.appendChild(element);
  });

  const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
  const dateFormat = new Intl.DateTimeFormat('en', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  });
  days.forEach(({ date, key, count }, offset) => {
    const position = weekday + offset;
    const column = Math.floor(position / 7) + 2;
    if (date.getUTCDate() === 1) {
      const month = document.createElement('span');
      month.className = 'post-activity-month';
      month.style.gridColumn = column;
      month.style.gridRow = 1;
      month.setAttribute('aria-hidden', 'true');
      month.textContent = monthFormat.format(date);
      grid.appendChild(month);
    }

    const day = document.createElement('span');
    day.className = 'post-activity-day' + (column > 34 ? ' post-activity-day-end' : '');
    day.style.gridColumn = column;
    day.style.gridRow = position % 7 + 2;
    day.style.setProperty('--activity-intensity', count / maximum);
    day.dataset.date = key;
    day.dataset.count = count;
    const label = count === 0 ? 'No posts' : `${count} ${count === 1 ? 'post' : 'posts'}`;
    day.setAttribute('aria-label', `${label} on ${dateFormat.format(date)}`);
    grid.appendChild(day);
  });

  container.hidden = false;
})();
