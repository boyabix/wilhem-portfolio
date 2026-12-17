let allProjects = [];
let activeCategory = 'all';
const safe = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');
        if (!response.ok) throw new Error('Could not load projects');
        allProjects = await response.json();
        if (!Array.isArray(allProjects)) throw new Error('Invalid project list');
        displayProjects(allProjects);
    } catch (error) {
        console.error(error);
        const container = document.getElementById('projects-container');
        if (container) container.innerHTML = '<p>Projects could not be loaded. Please refresh to try again.</p>';
    }
}
function displayProjects(projects) {
    const container = document.getElementById('projects-container');
    if (!container) return;
    container.innerHTML = '';
    const count = document.getElementById('projectCount');
    if(count) count.textContent = projects.length + (projects.length === 1 ? ' project' : ' projects');
    for (const project of projects) {
        const card = document.createElement('article');
        card.className = 'project-card';
        const image = project.images?.[0];
        const icon = /^fa-[a-z0-9-]+$/.test(project.icon || '') ? project.icon : 'fa-code';
        card.innerHTML = `<div class="project-image">${image ? `<img src="${safe(image)}" alt="${safe(project.title)} screenshot" loading="lazy">` : `<div class="project-placeholder" aria-hidden="true"><i class="fa-solid ${icon}"></i></div>`}</div>
        <div class="project-content"><span class="project-category">${safe(project.category)}</span><h3>${safe(project.title)}</h3><p>${safe(project.description)}</p>
        <div class="tech-stack">${project.tech.map(tech => `<span>${safe(tech)}</span>`).join('')}</div>
        <div class="project-footer"><span class="status">${safe(project.status)}</span><a href="project.html?id=${encodeURIComponent(project.id)}" class="view-btn" aria-label="View details for ${safe(project.title)}">View details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div></div>`;
        container.appendChild(card);
    }
    if(!projects.length) container.innerHTML = '<p>No projects in this category.</p>';
}
document.querySelectorAll('.filter-btn').forEach(button => button.addEventListener('click', () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll('.filter-btn').forEach(item => {
        const active = item === button;
        item.classList.toggle('active',active);
        item.setAttribute('aria-pressed',String(active));
    });
    displayProjects(activeCategory === 'all' ? allProjects : allProjects.filter(project => project.category === activeCategory));
}));
loadProjects();
