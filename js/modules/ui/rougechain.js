/**
 * RougeChain module - live chain panel and ecosystem directory.
 */
import { playSound, SOUNDS } from '../sound.js';
import { ROUGECHAIN, ECOSYSTEM } from '../../data/site-config.js';
import { fetchChainState, ChainStatus, formatCount, formatXrge } from '../web3/chain.js';

const REFRESH_MS = 20_000;
let refreshTimer = null;

/** Opens the RougeChain window and starts polling. */
export function openRougeChain() {
    playSound(SOUNDS.OPEN);
    const panel = document.getElementById('rougeChainInterface');
    if (!panel) return;

    panel.style.display = 'block';
    document.dispatchEvent(new CustomEvent('window:opened', { detail: { id: 'rougeChainInterface' } }));

    loadChainState();
    clearInterval(refreshTimer);
    refreshTimer = setInterval(loadChainState, REFRESH_MS);
}

/** Closes the window and stops polling. */
export function closeRougeChain() {
    playSound(SOUNDS.CLOSE);
    const panel = document.getElementById('rougeChainInterface');
    if (panel) panel.style.display = 'none';
    document.dispatchEvent(new CustomEvent('window:closed', { detail: { id: 'rougeChainInterface' } }));

    clearInterval(refreshTimer);
    refreshTimer = null;
}

/**
 * @param {string} id
 * @param {string} text
 */
function setField(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
}

const FIELDS = [
    'chainHeight', 'chainFinalized', 'chainValidators',
    'chainPeers', 'chainBaseFee', 'chainBurned'
];

/** Fetches and renders live chain state. */
export async function loadChainState() {
    const { status, data } = await fetchChainState();

    const live = document.getElementById('chainLive');

    if (status !== ChainStatus.OK) {
        FIELDS.forEach(id => setField(id, '--'));
        setField('chainUpdated', 'Chain API unreachable. Retrying shortly.');
        if (live) {
            live.textContent = 'offline';
            live.className = 'chain-live chain-live-off';
        }
        return;
    }

    setField('chainHeight', formatCount(data.height));
    setField('chainFinalized', formatCount(data.finalizedHeight));
    setField('chainValidators', data.validatorCount === null
        ? '--'
        : `${formatCount(data.activeValidators ?? data.validatorCount)} active`);
    setField('chainPeers', formatCount(data.peerCount ?? data.connectedPeers));
    setField('chainBaseFee', formatXrge(data.baseFee, 6));
    setField('chainBurned', formatXrge(data.feesBurned, 4));

    setField('chainUpdated', [
        data.chainId,
        data.nodeName ? `via ${data.nodeName}` : null,
        `updated ${new Date(data.updatedAt).toLocaleTimeString()}`
    ].filter(Boolean).join(' - '));

    if (live) {
        live.textContent = data.producing ? 'producing blocks' : 'idle';
        live.className = data.producing ? 'chain-live' : 'chain-live chain-live-off';
    }
}

/**
 * Builds one ecosystem tile.
 * @param {{name: string, url: string, sprite: string, blurb: string}} entry
 * @returns {HTMLElement}
 */
function buildEcosystemTile(entry) {
    const tile = document.createElement('a');
    tile.className = 'eco-tile';
    tile.href = entry.url;
    tile.target = '_blank';
    tile.rel = 'noopener noreferrer';

    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('class', 'ico');
    icon.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#i-${entry.sprite}`);
    icon.appendChild(use);

    const body = document.createElement('span');
    body.className = 'eco-body';

    const name = document.createElement('strong');
    name.textContent = entry.name;

    const blurb = document.createElement('span');
    blurb.className = 'eco-blurb';
    blurb.textContent = entry.blurb;

    body.append(name, blurb);
    tile.append(icon, body);
    return tile;
}

/** Renders the ecosystem directory, grouped as on rougecoin.io. */
export function renderEcosystem() {
    const container = document.getElementById('ecosystemGrid');
    if (!container) return;

    container.textContent = '';

    const groups = new Map();
    ECOSYSTEM.forEach(entry => {
        if (!groups.has(entry.group)) groups.set(entry.group, []);
        groups.get(entry.group).push(entry);
    });

    groups.forEach((entries, group) => {
        const section = document.createElement('section');
        section.className = 'eco-group';

        const heading = document.createElement('h4');
        heading.textContent = group;

        const grid = document.createElement('div');
        grid.className = 'eco-grid';
        entries.forEach(entry => grid.appendChild(buildEcosystemTile(entry)));

        section.append(heading, grid);
        container.appendChild(section);
    });
}

/** Fills the static facts that come from config rather than the API. */
export function initRougeChain() {
    setField('chainIdLabel', ROUGECHAIN.chainId);
    setField('chainSignatures', ROUGECHAIN.signatures);
    setField('chainKeyExchange', ROUGECHAIN.keyExchange);
    setField('chainLicense', ROUGECHAIN.license);
    renderEcosystem();
}
