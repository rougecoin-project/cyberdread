/**
 * Explorer module - file explorer window and its folder views.
 */
import { playSound, SOUNDS } from '../sound.js';
import { PROJECTS, LINKS } from '../../data/site-config.js';

/** Opens the file explorer window. */
export function openExplorer() {
    playSound(SOUNDS.OPEN);
    const explorer = document.getElementById('explorer');
    if (!explorer) return;
    explorer.style.display = 'block';
    document.dispatchEvent(new CustomEvent('window:opened', { detail: { id: 'explorer' } }));
}

/** Closes the file explorer window. */
export function closeExplorer() {
    playSound(SOUNDS.CLOSE);
    const explorer = document.getElementById('explorer');
    if (explorer) explorer.style.display = 'none';
    document.dispatchEvent(new CustomEvent('window:closed', { detail: { id: 'explorer' } }));
}

/**
 * Shows a folder's contents.
 * @param {string} id - The ID of the content panel to show
 */
export function showContent(id) {
    playSound(SOUNDS.CLICK);
    const container = document.querySelector('.folder-container');
    if (container) container.style.display = 'none';

    document.querySelectorAll('.folder-content.active')
        .forEach(panel => panel.classList.remove('active'));

    const content = document.getElementById(id);
    if (content) content.classList.add('active');

    if (id === 'about-me') playSound(SOUNDS.LOADING);
}

/**
 * Returns to the folder listing.
 * @param {string} id - The ID of the content panel to hide
 */
export function hideContent(id) {
    playSound(SOUNDS.CLICK);
    const container = document.querySelector('.folder-container');
    if (container) container.style.display = 'flex';

    const content = document.getElementById(id);
    if (content) content.classList.remove('active');
}

/**
 * Builds one project or link tile.
 *
 * An entry carries one of `banner` (wide key art, shown at full aspect),
 * `icon` (a square bitmap in assets/img) or `sprite` (an id in the inline
 * SVG sprite). Sprites keep their stroke colour tied to the accent theme
 * and need no new image files.
 * @param {{name: string, url: string, banner?: string, icon?: string, sprite?: string, status?: string, blurb?: string}} entry
 * @returns {HTMLElement}
 */
function buildTile(entry) {
    const tile = document.createElement('a');
    tile.className = 'project-item';
    tile.href = entry.url;
    tile.target = '_blank';
    tile.rel = 'noopener noreferrer';

    let thumb;
    if (entry.banner) {
        tile.classList.add('project-item-wide');
        thumb = document.createElement('img');
        thumb.className = 'project-thumb project-banner';
        thumb.src = entry.banner;
        thumb.alt = '';
        thumb.loading = 'lazy';
        thumb.decoding = 'async';
    } else if (entry.sprite) {
        thumb = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        thumb.setAttribute('class', 'project-thumb project-sprite');
        thumb.setAttribute('aria-hidden', 'true');
        const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', `#i-${entry.sprite}`);
        thumb.appendChild(use);
    } else {
        thumb = document.createElement('img');
        thumb.className = 'project-thumb';
        thumb.src = entry.icon;
        thumb.alt = '';
        thumb.loading = 'lazy';
        thumb.decoding = 'async';
    }

    const label = document.createElement('div');
    label.className = 'project-label';
    label.textContent = entry.name;

    tile.append(thumb, label);

    if (entry.status) {
        const badge = document.createElement('span');
        badge.className = `status-badge status-${entry.status}`;
        badge.textContent = entry.status;
        tile.appendChild(badge);
    }

    if (entry.blurb) tile.title = entry.blurb;

    return tile;
}

/**
 * Renders the Projects and Links folders from site-config, so adding work
 * means editing one data file instead of hand-writing markup.
 */
export function renderExplorerContent() {
    const projects = document.getElementById('projectsGrid');
    if (projects) {
        projects.textContent = '';
        PROJECTS.forEach(project => projects.appendChild(buildTile(project)));
    }

    const links = document.getElementById('linksGrid');
    if (links) {
        links.textContent = '';
        LINKS.forEach(link => links.appendChild(buildTile({
            name: link.label,
            url: link.url,
            icon: link.img,
            sprite: link.sprite
        })));
    }
}

/** Opens the lightbox for a full-size image. */
export function openImageViewer(src, alt = '') {
    const viewer = document.getElementById('imageViewer');
    const image = document.getElementById('viewerImage');
    if (!viewer || !image) return;
    image.src = src;
    image.alt = alt;
    viewer.style.display = 'flex';
    playSound(SOUNDS.OPEN);
}

/** Closes the image lightbox. */
export function closeImageViewer() {
    const viewer = document.getElementById('imageViewer');
    if (viewer) viewer.style.display = 'none';
    playSound(SOUNDS.CLOSE);
}

/** Keeps the explorer body sized when the window is resized. */
export function initExplorerResize() {
    const explorer = document.getElementById('explorer');
    if (!explorer || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(entries => {
        entries.forEach(entry => {
            const content = entry.target.querySelector('.explorer-content');
            if (content) content.style.height = `${entry.contentRect.height - 40}px`;
        });
    });
    observer.observe(explorer);

    // Escape closes the lightbox.
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeImageViewer();
    });
}
