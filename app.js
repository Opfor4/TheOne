/* Skill tree renderer */
(function () {
  'use strict';

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  onReady(function () {
    const source = window.SKILL_TREE;
    const tree = document.getElementById('tree');
    const canvas = document.getElementById('canvas');
    const search = document.getElementById('search');
    const dossier = document.getElementById('dossier');
    const dossierBody = document.getElementById('dossier-body');
    const closeDossier = document.getElementById('close-dossier');
    const emptyState = document.getElementById('empty-state');
    const statusText = document.querySelector('.status span');

    if (!source || !tree || !canvas || !search) return;

    const metaKeys = new Set([
      'title', 'name', 'label', 'description', 'desc', 'drill', 'resource',
      'resources', 'link', 'url', 'href', 'children', 'nodes', 'items', 'subitems', 'subskills'
    ]);

    function normalizeNamedNode(name, raw) {
      const children = Object.entries(raw)
        .filter(([key, value]) => !metaKeys.has(key.toLowerCase()) && value && typeof value === 'object')
        .map(([childName, childRaw]) => normalizeNamedNode(childName, childRaw));

      return {
        name,
        description: raw.description || raw.desc || '',
        drill: raw.drill || '',
        resources: Array.isArray(raw.resources)
          ? raw.resources.filter(resource => resource && resource.url).map(resource => ({
              name: resource.name || 'Open resource',
              url: resource.url
            }))
          : [],
        resource: typeof raw.resource === 'string'
          ? raw.resource
          : (raw.resource && (raw.resource.url || raw.resource.href)) || '',
        resourceLabel: raw.resource && typeof raw.resource === 'object'
          ? (raw.resource.label || raw.resource.name || 'Open resource')
          : 'Open resource',
        children,
        expanded: true
      };
    }

    let idCounter = 0;
    const roots = Object.entries(source)
      .filter(([key, value]) => !metaKeys.has(key.toLowerCase()) && value && typeof value === 'object')
      .map(([name, raw]) => {
        const node = normalizeNamedNode(name, raw);
        node.id = 'node-' + (++idCounter);
        return node;
      });

    function assignIds(nodes) {
      nodes.forEach(node => {
        if (!node.id) node.id = 'node-' + (++idCounter);
        assignIds(node.children);
      });
    }
    assignIds(roots);

    function countNodes(nodes) {
      return nodes.reduce((total, node) => total + 1 + countNodes(node.children), 0);
    }

    if (statusText) statusText.textContent = 'FRAMEWORK ACTIVE // ' + countNodes(roots) + ' NODES';

    function closeDrawer() {
      dossier.classList.remove('open');
    }

    function openDrawer(node) {
      dossierBody.innerHTML = '';

      const meta = document.createElement('div');
      meta.className = 'dossier-meta';
      meta.textContent = 'SUBJECT // ' + node.name.toUpperCase();
      dossierBody.appendChild(meta);

      const title = document.createElement('h2');
      title.textContent = node.name;
      dossierBody.appendChild(title);

      if (node.description) {
        const description = document.createElement('p');
        description.textContent = node.description;
        dossierBody.appendChild(description);
      }

      if (node.drill) {
        const section = document.createElement('div');
        section.className = 'section';
        const heading = document.createElement('h3');
        heading.textContent = 'PRACTICE DRILL';
        const drill = document.createElement('p');
        drill.textContent = node.drill;
        section.appendChild(heading);
        section.appendChild(drill);
        dossierBody.appendChild(section);
      }

      const resources = node.resources && node.resources.length
        ? node.resources
        : (node.resource ? [{ name: node.resourceLabel, url: node.resource }] : []);

      if (resources.length) {
        const section = document.createElement('div');
        section.className = 'section';
        const heading = document.createElement('h3');
        heading.textContent = 'TRAINING ROUTES // ' + resources.length;
        section.appendChild(heading);
        resources.forEach(resource => {
          const link = document.createElement('a');
          link.className = 'resource';
          link.href = resource.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = resource.name;
          section.appendChild(link);
        });
        dossierBody.appendChild(section);
      }

      dossier.classList.add('open');
    }

    closeDossier.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeDrawer();
    });

    function matches(node, query) {
      if (!query) return true;
      const resourceText = node.resources.map(resource => resource.name + ' ' + resource.url).join(' ');
      const ownText = [node.name, node.description, node.drill, resourceText].join(' ').toLowerCase();
      return ownText.includes(query) || node.children.some(child => matches(child, query));
    }

    function render() {
      tree.querySelectorAll('.node, .st-link-svg').forEach(element => element.remove());

      const query = search.value.trim().toLowerCase();
      const visibleRoots = roots.filter(root => matches(root, query));
      const positions = new Map();
      let leafIndex = 0;

      function visibleChildren(node) {
        const children = query
          ? node.children.filter(child => matches(child, query))
          : node.children;
        return query || node.expanded ? children : [];
      }

      function measure(node, depth) {
        const children = visibleChildren(node);
        if (!children.length) {
          const position = { x: depth, y: leafIndex * 58 + 82 };
          positions.set(node, position);
          leafIndex++;
          return position;
        }

        const childPositions = children.map(child => measure(child, depth + 1));
        const position = {
          x: depth,
          y: (childPositions[0].y + childPositions[childPositions.length - 1].y) / 2
        };
        positions.set(node, position);
        return position;
      }

      visibleRoots.forEach(root => measure(root, 0));

      let maxDepth = 0;
      positions.forEach(position => {
        maxDepth = Math.max(maxDepth, position.x);
      });

      const height = Math.max(canvas.clientHeight || 600, leafIndex * 58 + 164);
      const width = Math.max(canvas.clientWidth || 1100, (maxDepth + 1) * 276 + 128);
      tree.style.width = width + 'px';
      tree.style.height = height + 'px';

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'st-link-svg');
      svg.setAttribute('width', width);
      svg.setAttribute('height', height);
      svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
      svg.style.position = 'absolute';
      svg.style.left = '0';
      svg.style.top = '0';
      svg.style.overflow = 'visible';
      svg.style.pointerEvents = 'none';
      tree.appendChild(svg);

      function paint(node) {
        const position = positions.get(node);
        if (!position) return;

        const x = 64 + position.x * 276;
        const y = position.y;
        const element = document.createElement('div');
        const isLeaf = node.children.length === 0;
        const isOpen = query ? true : node.expanded;
        element.className = 'node' + (isOpen ? ' open' : '') + (isLeaf ? ' leaf' : '') + ' depth-' + position.x;

        if (query) {
          const resourceText = node.resources.map(resource => resource.name + ' ' + resource.url).join(' ');
          const ownText = [node.name, node.description, node.drill, resourceText].join(' ').toLowerCase();
          if (ownText.includes(query)) element.classList.add('search-match');
        }

        element.style.left = x + 'px';
        element.style.top = (y - 22) + 'px';
        element.style.position = 'absolute';
        element.setAttribute('role', 'button');
        element.setAttribute('tabindex', '0');

        if (!isLeaf) {
          const toggle = document.createElement('span');
          toggle.className = 'toggle';
          toggle.textContent = isOpen ? '−' : '+';
          element.appendChild(toggle);
        }

        const label = document.createElement('span');
        label.className = 'node-label';
        label.textContent = node.name;
        element.appendChild(label);

        const activate = () => {
          if (node.children.length) {
            node.expanded = !node.expanded;
            render();
          } else {
            openDrawer(node);
          }
        };

        element.addEventListener('click', activate);
        element.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activate();
          }
        });

        tree.appendChild(element);

        visibleChildren(node).forEach(child => {
          const childPosition = positions.get(child);
          if (!childPosition) return;

          const childX = 64 + childPosition.x * 276;
          const childY = childPosition.y;
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          const startX = x + 190;
          const endX = childX;
          const middleX = startX + (endX - startX) / 2;

          path.setAttribute('d', `M ${startX} ${y} C ${middleX} ${y}, ${middleX} ${childY}, ${endX} ${childY}`);
          path.setAttribute('fill', 'none');
          path.setAttribute('stroke', '#3a424a');
          path.setAttribute('stroke-width', '1');
          svg.appendChild(path);
          paint(child);
        });
      }

      visibleRoots.forEach(paint);
      emptyState.style.display = visibleRoots.length ? 'none' : 'block';
    }

    let searchTimer;
    search.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(render, 80);
    });

    render();
  });
})();
