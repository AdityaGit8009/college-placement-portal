// Fictional development opportunities from the Launchpad seed catalogue.
const opportunities = [
  { title: 'Software Engineer Intern', company: 'Northstar Labs', location: 'Bengaluru', kind: 'Internship', pay: '25000 / month' },
  { title: 'Graduate Software Engineer', company: 'Orbit Technologies', location: 'Hyderabad', kind: 'Job', pay: '8–12 LPA' },
  { title: 'Frontend Developer Intern', company: 'Studio Eight', location: 'Remote', kind: 'Internship', pay: '20000 / month' },
];

const form = document.getElementById('searchForm');
const input = document.getElementById('search');
const status = document.getElementById('searchStatus');
const results = document.getElementById('jobResults');

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function showMatches() {
  const query = input.value.trim().toLowerCase();
  const matches = opportunities.filter(({ title, company }) =>
    title.toLowerCase().includes(query) || company.toLowerCase().includes(query),
  );
  const cards = matches.map(({ title, company, location, kind, pay }) => {
    const article = element('article', 'col-md-6 col-xl-4');
    const card = element('div', 'job-card');
    card.append(
      element('span', 'job-type', kind),
      element('p', 'company-name', company),
      element('h2', 'h5', title),
      element('p', 'job-meta', `${location} · ${pay}`),
    );
    article.append(card);
    return article;
  });
  results.replaceChildren(...cards);
  status.textContent = matches.length === 0
    ? 'No opportunities match your search.'
    : `${matches.length} ${matches.length === 1 ? 'opportunity' : 'opportunities'}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  showMatches();
});
showMatches();
