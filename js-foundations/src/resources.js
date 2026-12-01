export async function getResources(signal, fixture = 'resources.json') {
    const response = await fetch(`${import.meta.env.BASE_URL}${fixture}`, { signal });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || !data.every(isValidResource)) {
        throw new Error('Unexpected resource data.');
    }

    return data;
}

function isValidResource(item) {
    if (
        item === null ||
        typeof item !== 'object' ||
        typeof item.title !== 'string' ||
        item.title.trim() === '' ||
        typeof item.url !== 'string'
    ) {
        return false;
    }

    try {
        const url = new URL(item.url);

        return url.protocol === 'https:' ||
               url.protocol === 'http:';
    } catch {
        return false;
    }
}