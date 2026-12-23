/**
 * Site configuration - the single source of truth for everything that changes.
 *
 * If information on the site is out of date, edit THIS file. The terminal,
 * explorer, RougeCoin panel and taskbar all read from here, so one edit
 * updates every surface at once.
 */

export const SITE = {
    handle: 'cyberdread',
    os: '{Dread_OS}',
    // Bumped by hand on meaningful releases; shown on the boot screen.
    version: '7.0',
    tagline: 'netrunner // builder // signal in the noise',
    bio: [
        "I see you made it -- welcome to the liminal surface of dust that falls",
        "from the inner workings of my ICE server, {Dread_OS}.",
        "I'm a netrunner, and other things: I build on-chain tools, ship weird",
        "web experiments, and make music somewhere between synthwave and trap.",
        "",
        "These days most of that goes into RougeChain: a Layer 1 that was",
        "post-quantum from genesis rather than patched later. Mainnet is live."
    ]
};

/**
 * Links surfaced in the explorer, the terminal (`links`) and the RougeCoin panel.
 */
export const LINKS = [
    { id: 'x',        label: 'X',        url: 'https://x.com/rougecoin',                  sprite: 'x' },
    { id: 'youtube',  label: 'YouTube',  url: 'https://www.youtube.com/@rougecoin',       sprite: 'youtube' },
    { id: 'telegram', label: 'Telegram', url: 'https://t.me/rougecoinv3',                 sprite: 'telegram' },
    { id: 'discord',  label: 'Discord',  url: 'https://discord.gg/Fn6CCrx8jP',            sprite: 'discord' },
    { id: 'github',   label: 'GitHub',   url: 'https://github.com/cyberdreadx/rougechain-node', sprite: 'github' },
    { id: 'docs',     label: 'Docs',     url: 'https://docs.rougechain.io',               sprite: 'book' }
];

/**
 * Projects listed in the explorer and by the terminal's `projects` command.
 * Add new work here -- `status` renders as a badge: live | wip | archived.
 */
export const PROJECTS = [
    {
        name: 'Gltch Runner',
        url: 'https://store.steampowered.com/app/5861490/Gltch_Runner/',
        banner: 'assets/img/gltch-runner.jpg',
        status: 'soon',
        blurb: 'Cyberpunk action RPG. Eleven missing days, a city to live in, and contracts to run.'
    },
    {
        name: 'RougeChain',
        url: 'https://rougechain.io',
        sprite: 'chain',
        status: 'live',
        blurb: 'Post-quantum Layer 1. ML-DSA-65 signatures from genesis, WASM contracts, Apache 2.0.'
    },
    {
        name: 'RougeCoin (XRGE)',
        url: 'https://rougecoin.io',
        icon: 'assets/img/rougecoin-icon.png',
        status: 'live',
        blurb: "RougeChain's native token, and an ERC-20 on Base."
    },
    {
        name: 'Qwalla',
        url: 'https://apps.apple.com/us/app/qwalla/id6794071016',
        sprite: 'wallet',
        status: 'live',
        blurb: 'iOS wallet: hold XRGE, encrypted chat and mail, on-chain apps.'
    },
    {
        name: 'RougeChain Wallet',
        url: 'https://chromewebstore.google.com/detail/rougechain-wallet/ilkbgjgphhaolfdjkfefdfiifipmhakj',
        sprite: 'puzzle',
        status: 'live',
        blurb: 'Browser extension for Chrome, Edge, Brave, Firefox, Arc and Opera.'
    },
    {
        name: 'RouGee',
        url: 'https://rougee.app',
        icon: 'assets/img/rougee-icon.png',
        status: 'live',
        blurb: 'An un-deplatformable photo network. No shadowbans, no disabled accounts.'
    },
    {
        name: 'qRougee',
        url: 'https://music.rougee.app',
        icon: 'assets/img/qrougee-icon.png',
        status: 'live',
        blurb: 'Own your sound. Stream, collect and trade music NFTs; artists earn royalties on every sale.'
    },
    {
        name: 'Dread_OS',
        url: 'https://github.com/rougecoin-project/cyberdread',
        icon: 'assets/img/folder-icon.png',
        status: 'live',
        blurb: 'This desktop. Vanilla JS, no build step, no framework.'
    }
];

/**
 * Music player playlist. `src` is relative to the site root.
 */
export const PLAYLIST = [
    { title: 'Cyberpunk Nights', artist: 'CyberDread', src: 'assets/music/track1.mp3' },
    { title: 'Neon Streets',     artist: 'CyberDread', src: 'assets/music/track2.mp3' },
    { title: 'Digital Dreams',   artist: 'CyberDread', src: 'assets/music/track3.mp3' },
    { title: 'AI Trappin',       artist: 'CyberDread', src: 'assets/music/track4.mp3' }
];

/**
 * Base network token addresses used by the wallet and swap modules.
 *
 * XRGE lives on Base, not Ethereum mainnet. The site previously pointed at
 * 0xA1c7D450130bb77c6a23DdFAeCbC4a060215384b on mainnet, which is a real
 * XRGE contract but not the one with the live pool.
 *
 * All addresses below were verified on-chain against Base
 * (symbol() and decimals() via https://mainnet.base.org).
 */
export const TOKENS = {
    ETH:  { symbol: 'ETH',  address: 'ETH', decimals: 18 },
    WETH: { symbol: 'WETH', address: '0x4200000000000000000000000000000000000006', decimals: 18 },
    USDC: { symbol: 'USDC', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', decimals: 6 },
    USDT: { symbol: 'USDT', address: '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2', decimals: 6 },
    XRGE: { symbol: 'XRGE', address: '0x147120faEC9277ec02d957584CFCD92B56A24317', decimals: 18 }
};

/**
 * The XRGE/USDC pool on Base, created 2025-10-22.
 *
 * Named explicitly because DEXScreener does not currently index it (the
 * pool is below its liquidity/volume threshold), so market.js falls back to
 * GeckoTerminal, which addresses pools directly.
 */
export const XRGE_POOL = {
    network: 'base',
    address: '0x059e10d26c64a63d04e1814f46305210eddc447d',
    pair: 'XRGE/USDC'
};

export const CHAIN = {
    id: 8453,
    hexId: '0x2105',
    name: 'Base',
    explorer: 'https://basescan.org',
    // Used when a wallet does not have Base configured yet.
    rpcUrls: ['https://mainnet.base.org'],
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }
};

/**
 * RougeChain - the post-quantum Layer 1 XRGE is native to.
 *
 * `api` serves live chain data; the endpoints below were verified against
 * the running mainnet node. Everything the RougeChain window shows comes
 * from there, so nothing on this site is a hand-typed figure that rots.
 */
export const ROUGECHAIN = {
    name: 'RougeChain',
    chainId: 'rougechain-mainnet-1',
    site: 'https://rougechain.io',
    docs: 'https://docs.rougechain.io',
    explorer: 'https://rougechain.io/blockchain',
    node: 'https://github.com/cyberdreadx/rougechain-node',
    api: 'https://api.rougechain.io/api',
    // NIST post-quantum primitives, for the panel's "why" line.
    signatures: 'ML-DSA-65 (FIPS 204)',
    keyExchange: 'ML-KEM-768 (FIPS 203)',
    license: 'Apache 2.0'
};

/**
 * Apps running on RougeChain, grouped the way rougecoin.io groups them.
 * Rendered as tiles in the RougeChain window.
 */
export const ECOSYSTEM = [
    { group: 'Use',         name: 'Messenger',    url: 'https://rougechain.io/messenger',  sprite: 'message', blurb: 'End-to-end encrypted chat' },
    { group: 'Use',         name: 'Mail',         url: 'https://rougechain.io/mail',       sprite: 'mail',    blurb: 'On-chain encrypted mail' },
    { group: 'Use',         name: 'RouGee',       url: 'https://rougee.app',               sprite: 'photo',   blurb: 'Un-deplatformable photo network' },
    { group: 'Use',         name: 'qRougee',      url: 'https://music.rougee.app',         sprite: 'note',    blurb: 'Own your sound; music NFTs' },

    { group: 'Play',        name: 'Gltch Runner', url: 'https://store.steampowered.com/app/5861490/Gltch_Runner/', sprite: 'gamepad', blurb: 'Cyberpunk action RPG, coming soon' },

    { group: 'Trade',       name: 'Swap',         url: 'https://rougechain.io/swap',       sprite: 'swap',    blurb: 'On-chain token swaps' },
    { group: 'Trade',       name: 'Pools',        url: 'https://rougechain.io/pools',      sprite: 'droplet', blurb: 'Provide liquidity' },
    { group: 'Trade',       name: 'Bridge',       url: 'https://rougechain.io/bridge',     sprite: 'bridge',  blurb: 'Base to RougeChain; BTC in as qBTC' },

    { group: 'Build',       name: 'Contracts',    url: 'https://rougechain.io/contracts',  sprite: 'code',    blurb: 'Deploy WASM contracts' },
    { group: 'Build',       name: 'Tokens',       url: 'https://rougechain.io/tokens',     sprite: 'tag',     blurb: 'Launch custom tokens' },
    { group: 'Build',       name: 'NFTs',         url: 'https://rougechain.io/nfts',       sprite: 'photo',   blurb: 'RC-721 collections' },
    { group: 'Build',       name: 'MCP agents',   url: 'https://rougechain.io/agents',     sprite: 'robot',   blurb: 'AI-native integration' },

    { group: 'Participate', name: 'Validators',   url: 'https://rougechain.io/validators', sprite: 'shield',  blurb: 'Stake XRGE, secure the chain' },
    { group: 'Participate', name: 'Run a node',   url: 'https://docs.rougechain.io/running-a-node/', sprite: 'server', blurb: 'Node setup guide' },
    { group: 'Participate', name: 'Web wallet',   url: 'https://rougechain.io/wallet',     sprite: 'wallet',  blurb: 'Fresh ML-DSA-65 wallet, nothing to install' }
];

/**
 * Where XRGE can actually be bought today.
 */
export const BUY_LINKS = [
    {
        name: 'Aerodrome',
        url: 'https://aerodrome.finance/swap?from=0x833589fcd6edb6e08f4c7c32d4f71b54bda02913&to=0x147120faec9277ec02d957584cfcd92b56a24317&chain0=8453&chain1=8453',
        sprite: 'swap',
        blurb: 'USDC to XRGE in the XRGE/USDC pool on Base'
    },
    {
        name: 'Coinbase',
        url: 'https://www.coinbase.com/price/base-rougecoin-4317',
        sprite: 'bank',
        blurb: 'DEX trading in the Coinbase app'
    }
];
