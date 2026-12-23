/**
 * Chain module - live RougeChain data from api.rougechain.io.
 *
 * Same contract as market.js: never throws, never invents a figure, and
 * reports a status the UI can render honestly.
 */
import { ROUGECHAIN } from '../../data/site-config.js';

const CACHE_TTL_MS = 15_000;
const REQUEST_TIMEOUT_MS = 8000;
const cache = new Map();

/** @enum {string} */
export const ChainStatus = {
    OK: 'ok',
    UNREACHABLE: 'unreachable'
};

/**
 * @param {string} path - path under the API root, e.g. '/stats'
 * @returns {Promise<Object>}
 */
async function getJson(path) {
    const response = await fetch(ROUGECHAIN.api + path, {
        headers: { accept: 'application/json' },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
    if (!response.ok) throw new Error(`RougeChain API responded ${response.status}`);
    return response.json();
}

/**
 * Reads chain stats, validator set and peer list in one go.
 *
 * The three calls are independent, so one failing endpoint does not blank
 * the whole panel: whatever came back is reported.
 * @returns {Promise<{status: string, data: Object|null}>}
 */
export async function fetchChainState() {
    const cached = cache.get('state');
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.result;

    const [stats, validators, peers] = await Promise.allSettled([
        getJson('/stats'),
        getJson('/validators'),
        getJson('/peers')
    ]);

    if (stats.status !== 'fulfilled') {
        console.warn('RougeChain stats unavailable:', stats.reason?.message);
        const result = { status: ChainStatus.UNREACHABLE, data: null };
        cache.set('state', { at: Date.now(), result });
        return result;
    }

    const s = stats.value || {};
    const validatorList = validators.status === 'fulfilled'
        ? (validators.value?.validators ?? [])
        : null;
    const peerList = peers.status === 'fulfilled'
        ? (peers.value?.peers ?? [])
        : null;

    const active = Array.isArray(validatorList)
        ? validatorList.filter(v => String(v.status).toLowerCase() === 'active').length
        : null;

    const result = {
        status: ChainStatus.OK,
        data: {
            chainId: s.chain_id ?? ROUGECHAIN.chainId,
            height: Number(s.network_height ?? 0),
            finalizedHeight: Number(s.finalized_height ?? 0),
            connectedPeers: Number(s.connected_peers ?? 0),
            peerCount: Array.isArray(peerList) ? peerList.length : null,
            validatorCount: Array.isArray(validatorList) ? validatorList.length : null,
            activeValidators: active,
            totalStake: Array.isArray(validatorList)
                ? validatorList.reduce((sum, v) => sum + (Number(v.stake) || 0), 0)
                : null,
            baseFee: Number(s.base_fee ?? 0),
            feesCollected: Number(s.total_fees_collected ?? 0),
            feesBurned: Number(s.total_fees_burned ?? 0),
            producing: Boolean(s.is_mining),
            nodeName: s.node_name ?? null,
            updatedAt: Date.now()
        }
    };

    cache.set('state', { at: Date.now(), result });
    return result;
}

/**
 * Formats an integer with thousands separators.
 * @param {number} value
 * @returns {string}
 */
export function formatCount(value) {
    if (!Number.isFinite(value)) return '--';
    return value.toLocaleString('en-US');
}

/**
 * Formats an XRGE amount, trimming trailing zeros.
 * @param {number} value
 * @param {number} [maxDigits]
 * @returns {string}
 */
export function formatXrge(value, maxDigits = 4) {
    if (!Number.isFinite(value)) return '--';
    return `${value.toLocaleString('en-US', { maximumFractionDigits: maxDigits })} XRGE`;
}
