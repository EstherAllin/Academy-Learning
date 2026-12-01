import { getResources } from './resources.js';
import { fallbackResources } from './resource-fallback.js';

const filter = document.querySelector('#resource-filter');
const status = document.querySelector('#resource-status');
const list = document.querySelector('#resource-list');
const retry = document.querySelector('#resource-retry');
const fallback = document.querySelector('#resource-fallback');

let resources = [];
let state = 'loading';

function renderResources() {
    list.replaceChildren();

    const search = filter.value.trim().toLowerCase();

    const matches = resources.filter(resource =>
        resource.title.toLowerCase().includes(search)
    );

    const prefix = state === 'fallback'
        ? 'Showing backup resources. '
        : '';

    if (matches.length === 0) {
        status.textContent = prefix + 'No resources found.';
        return;
    }

    for (const resource of matches) {
        const item = document.createElement('li');
        const link = document.createElement('a');

        link.textContent = resource.title;
        link.href = resource.url;

        item.appendChild(link);
        list.appendChild(item);
    }

    status.textContent = prefix + `${matches.length} resources found.`;
}

async function loadResources() {
    state = 'loading';
    status.textContent = 'Loading resources...';
    list.replaceChildren();
    retry.hidden = true;
    fallback.hidden = true;

    try {
        resources = await getResources();
        state = 'success';
        renderResources();
    } catch (error) {
        state = 'error';
        resources = [];
        status.textContent = 'Unable to load resources. Please try again.';
        retry.hidden = false;
        fallback.hidden = false;

        console.error(error);
    }
}

filter.addEventListener('input', () => {
    if (state === 'success' || state === 'fallback') {
        renderResources();
    }
});

retry.addEventListener('click', loadResources);

fallback.addEventListener('click', () => {
    resources = fallbackResources;
    state = 'fallback';
    fallback.hidden = true;
    renderResources();
});

loadResources();