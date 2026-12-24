const img = ([file, alt], extra = '') => `<img src="assets/${file}" alt="${alt}" ${extra}>`;
const sections = p => p.sections.map(([h, t]) => `<h3>${h}</h3><p>${t}</p>`).join('');
const tools = p => `<ul class="tools">${p.tools.map(t => `<li>${t}</li>`).join('')}</ul>`;
const figures = list => list.map(i => `<figure>${img(i, 'loading="lazy"')}<figcaption>${i[1]}</figcaption></figure>`).join('');

document.querySelectorAll('[data-profile]').forEach(list => {
    list.innerHTML = PROFILE[list.dataset.profile].map(([h, t]) => `<div><dt>${h}</dt><dd>${t}</dd></div>`).join('');
});
const software = p => p.software ? `<p class="software"><strong>Software:</strong> ${p.software}</p>` : '';

document.querySelectorAll('[data-studies]').forEach(el => { el.hidden = !SHOW_STUDIES; });

const thesis = PROJECTS.find(p => p.group === 'featured');
document.getElementById('thesis').innerHTML = `
    <div class="thesis-head">
        ${img(thesis.images[0])}
        <div>
            <p class="kind">${thesis.kind}</p>
            <h2 id="thesis-title">${thesis.title}</h2>
            <p class="lead">${thesis.summary}</p>
            <p><strong>My role:</strong> ${thesis.role}</p>
            ${software(thesis)}
            <dl class="facts">${thesis.facts.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl>
            <button class="btn" data-open="${thesis.id}">Read the full project</button>
        </div>
    </div>`;

const card = (p, h = 'h3') => `
    <article class="card">
        ${img(p.images[0], 'loading="lazy"')}
        <div>
            <p class="kind">${p.kind}</p>
            <${h}><button data-open="${p.id}">${p.title}</button></${h}>
            <p>${p.summary}</p>
            ${software(p)}
        </div>
    </article>`;
document.querySelector('.grid[data-group="project"]').innerHTML = PROJECTS.filter(p => p.group === 'project').map(p => card(p)).join('');
document.getElementById('study-groups').innerHTML = STUDY_GROUPS.map(([name, ids]) => `
    <h3 class="group-title">${name}</h3>
    <div class="grid" data-group="study">${ids.map(id => card(PROJECTS.find(p => p.id === id), 'h4')).join('')}</div>`).join('');

const dialog = document.getElementById('project');
document.addEventListener('click', e => {
    const opener = e.target.closest('[data-open]');
    if (opener) {
        const p = PROJECTS.find(x => x.id === opener.dataset.open);
        dialog.querySelector('.dialog-body').innerHTML = `
            <p class="kind">${p.kind}</p>
            <h2 id="d-title">${p.title}</h2>
            <p class="lead">${p.summary}</p>
            ${p.role ? `<h3>My role</h3><p>${p.role}</p>` : ''}
            ${sections(p)}
            ${software(p)}
            ${tools(p)}
            <div class="figures">${figures(p.images)}</div>`;
        dialog.showModal();
        dialog.scrollTop = 0;
        document.body.classList.add('locked');
    } else if (e.target === dialog || e.target.closest('.close')) {
        dialog.close();
    }
});
dialog.addEventListener('close', () => document.body.classList.remove('locked'));
