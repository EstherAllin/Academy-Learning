import { getResources } from './resources.js';
import { fallbackResources } from './resource-fallback.js';

const filter = document.querySelector('#resource-filter');
const status = document.querySelector('#resource-status');
const list = document.querySelector('#resource-list');
const retry = document.querySelector('#resource-retry');
const fallback = document.querySelector('#resource-fallback');

let resources = [];
let state = 'loading';
let activeController;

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

    status.textContent = prefix +
    `${matches.length} ${matches.length === 1 ? 'resource' : 'resources'} found.`;
}

function renderState(nextState) {
    state = nextState;

    retry.hidden = state !== 'error' && state !== 'fallback';
    fallback.hidden = state !== 'error';

    if (state === 'loading') {
        list.replaceChildren();
        status.textContent = 'Loading resources...';
    } else if (state === 'error') {
        list.replaceChildren();
        status.textContent =
            'Unable to load resources. Please try again.';
    } else {
        renderResources();
    }
}

async function loadResources() {
    activeController?.abort();

    const current = new AbortController();
    activeController = current;

    retry.disabled = true;
    renderState('loading');

    try {
        const fixture = new URLSearchParams(window.location.search).get('fixture');

const data = await getResources(
    current.signal,
    fixture || 'resources.json'
);
        if (current !== activeController) return;

        resources = data;
        renderState('success');
    } catch (error) {
        if (
            error.name === 'AbortError' ||
            current !== activeController
        ) {
            return;
        }

        resources = [];
        renderState('error');
        console.error(error);
    } finally {
        if (current === activeController) {
            retry.disabled = false;
            activeController = undefined;
        }
    }
}

filter.addEventListener('input', () => {
    if (state === 'fallback') {
        renderResources();
    } else {
        loadResources();
    }
});

retry.addEventListener('click', loadResources);

fallback.addEventListener('click', () => {
    resources = fallbackResources;
    renderState('fallback');
});

window.addEventListener('pagehide', () => {
    activeController?.abort();
    activeController = undefined;
});

window.addEventListener('pageshow', event => {
    if (event.persisted) {
        loadResources();
    }
});

loadResources();