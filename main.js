const projects = [
  {
    id: 'sipora',
    name: 'Sipora',
    description: 'BAC calculator and responsible drinking companion.',
    status: 'Released',
    type: 'Mobile App',
    links: [{ label: 'Open app site', url: 'https://sipora.petrachuk.dev' }],
  },
  {
    id: 'netbridge',
    name: 'NetBridge',
    description: 'Distributed messaging framework for .NET microservices.',
    status: 'In Development',
    type: 'Backend Library',
    links: [],
  },
  {
    id: 'more',
    name: 'More projects coming',
    description: 'New apps, libraries and engineering experiments in progress.',
    status: 'Experimental',
    type: 'Prototype',
    links: [],
    placeholder: true,
  },
];

const statusClass = {
  'Released':       'badge-released',
  'In Development': 'badge-dev',
  'Experimental':   'badge-experimental',
  'Archived':       'badge-archived',
};

function renderCard(p) {
  const cardClass = 'project-card' + (p.placeholder ? ' project-card--placeholder' : '');
  const links = p.links.length
    ? `<footer class="card-links">${p.links.map(l =>
        `<a href="${l.url}" class="card-link" rel="noopener noreferrer">${l.label} ↗</a>`
      ).join('')}</footer>`
    : '';
  return `<article class="${cardClass}" aria-label="${p.name}">
  <div class="card-meta">
    <span class="badge ${statusClass[p.status]}">${p.status}</span>
    <span class="card-type">${p.type}</span>
  </div>
  <h3 class="card-title">${p.name}</h3>
  <p class="card-description">${p.description}</p>
  ${links}
</article>`;
}

const grid = document.getElementById('projects-grid');
if (grid) grid.innerHTML = projects.map(renderCard).join('');
