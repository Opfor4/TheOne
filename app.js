/* Skill tree renderer */
(function () {
  'use strict';

  const styles = document.createElement('style');
  styles.textContent = `
    :root { --st-bg:#0b1020; --st-panel:#11182b; --st-border:#26324d; --st-text:#edf2ff; --st-muted:#9aa8c7; --st-accent:#6de4b5; }
    * { box-sizing: border-box; }
    body { margin:0; background:var(--st-bg); color:var(--st-text); font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif; }
    #skill-tree-app { height:100vh; display:flex; flex-direction:column; overflow:hidden; }
    .st-toolbar { height:68px; flex:0 0 68px; display:flex; align-items:center; gap:12px; padding:12px 18px; border-bottom:1px solid var(--st-border); background:rgba(11,16,32,.96); }
    .st-title { font-weight:750; letter-spacing:.04em; margin-right:auto; }
    #skill-search { width:min(420px,42vw); height:42px; border:1px solid var(--st-border); border-radius:10px; background:#151d32; color:var(--st-text); outline:none; padding:0 14px; }
    #skill-search:focus { border-color:var(--st-accent); box-shadow:0 0 0 3px rgba(109,228,181,.12); }
    #skill-tree-wrap { position:relative; flex:1; overflow:auto; background-image:radial-gradient(circle at 1px 1px,rgba(143,160,194,.11) 1px,transparent 0); background-size:22px 22px; }
    #skill-tree-canvas { position:relative; min-width:100%; min-height:100%; }
    .st-links { position:absolute; inset:0; pointer-events:none; overflow:visible; }
    .st-link { fill:none; stroke:#52617e; stroke-width:1.6; }
    .st-node { position:absolute; width:150px; height:44px; display:flex; align-items:center; gap:8px; padding:0 10px; border:1px solid var(--st-border); border-radius:10px; background:linear-gradient(180deg,#182239,#12192b); color:var(--st-text); cursor:pointer; user-select:none; box-shadow:0 8px 22px rgba(0,0,0,.18); transition:border-color .18s,transform .18s,background .18s; }
    .st-node:hover { border-color:var(--st-accent); transform:translateY(-1px); }
    .st-node.st-leaf { cursor:pointer; }
    .st-node.st-leaf:after { content:'›'; margin-left:auto; color:var(--st-accent); font-size:20px; }
    .st-chevron { width:18px; height:18px; flex:0 0 18px; display:grid; place-items:center; border-radius:50%; background:#26334e; color:#b9c6df; font-size:11px; transition:transform .18s; }
    .st-node.st-open .st-chevron { transform:rotate(90deg); }
    .st-label { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; font-weight:650; }
    #dossier-backdrop { position:fixed; inset:0; z-index:20; background:rgba(3,7,18,.42); opacity:0; pointer-events:none; transition:opacity .24s; }
    #dossier-backdrop.st-visible { opacity:1; pointer-events:auto; }
    #dossier { position:fixed; z-index:21; top:0; right:0; width:min(420px,92vw); height:100vh; padding:24px; overflow-y:auto; background:#11182b; border-left:1px solid var(--st-border); box-shadow:-20px 0 50px rgba(0,0,0,.38); transform:translateX(100%); transition:transform .28s cubic-bezier(.2,.75,.25,1); }
    #dossier.st-visible { transform:translateX(0); }
    .st-dossier-head { display:flex; align-items:flex-start; gap:12px; }
    .st-dossier-title { flex:1; margin:0; font-size:24px; }
    #dossier-close { width:36px; height:36px; border:1px solid var(--st-border); border-radius:8px; background:#19223a; color:var(--st-text); cursor:pointer; }
    .st-dossier-section { margin-top:22px; }
    .st-dossier-section h3 { margin:0 0 8px; color:var(--st-accent); font-size:12px; text-transform:uppercase; letter-spacing:.12em; }
    .st-dossier-section p { margin:0; color:#bdc7dc; line-height:1.65; white-space:pre-wrap; }
    .st-dossier-link { display:inline-block; margin-top:12px; color:var(--st-accent); text-decoration:none; border-bottom:1px solid rgba(109,228,181,.4); }
    @media (max-width:600px) { .st-title { display:none; } #skill-search { width:100%; } }
  `;
  document.head.appendChild(styles);

  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once:true });
    else fn();
  }

  onReady(function () {
    const source = window.SKILL_TREE;
    if (!source) return;

    const app = document.createElement('div');
    app.id = 'skill-tree-app';
    app.innerHTML = `
      <header class="st-toolbar">
        <div class="st-title">SKILL TREE</div>
        <input id="skill-search" type="search" placeholder="Search skills…" autocomplete="off" aria-label="Search skill tree">
      </header>
      <main id="skill-tree-wrap"><div id="skill-tree-canvas"></div></main>
      <div id="dossier-backdrop"></div>
      <aside id="dossier" aria-hidden="true"></aside>`;
    document.body.prepend(app);

    const canvas = document.getElementById('skill-tree-canvas');
    const search = document.getElementById('skill-search');
    const dossier = document.getElementById('dossier');
    const backdrop = document.getElementById('dossier-backdrop');

    function textOf(v) {
      if (v == null) return '';
      if (typeof v === 'string' || typeof v === 'number') return String(v);
      if (Array.isArray(v)) return v.join(', ');
      if (typeof v === 'object') return v.title || v.name || v.label || v.url || v.description || '';
      return '';
    }

    function normalize(raw) {
      if (raw == null) return null;
      if (typeof raw === 'string' || typeof raw === 'number') return { name:String(raw), children:[], _raw:raw };
      if (Array.isArray(raw)) {
        return raw.map(normalize).filter(Boolean);
      }
      if (typeof raw === 'object') {
        const name = textOf(raw.name ?? raw.title ?? raw.label ?? raw.skill ?? raw.id);
        let children = raw.children ?? raw.nodes ?? raw.items ?? raw.subitems ?? raw.subskills;
        if (children == null) {
          const candidates = Object.keys(raw).filter(k => !/^(name|title|label|skill|id|description|desc|drill|link|url|href)$/i.test(k));
          const vals = candidates.map(k => raw[k]).filter(v => typeof v === 'object' && v !== null);
          if (vals.length) children = vals;
        }
        const arr = Array.isArray(children) ? children : (children && typeof children === 'object' ? Object.entries(children).map(([k,v]) => typeof v === 'object' && v !== null && !Array.isArray(v) ? {name:k,...v} : {name:k, children:Array.isArray(v)?v:[]}) : []);
        return {name: name || 'Untitled', children: arr.map(normalize).filter(Boolean), description:textOf(raw.description ?? raw.desc), drill:textOf(raw.drill), link:raw.link ?? raw.url ?? raw.href, _raw:raw};
      }
      return null;
    }

    let roots = normalize(source);
    if (!Array.isArray(roots)) roots = [roots];

    let uid = 0;
    function prepare(nodes) {
      nodes.forEach(n => {
        n.id = 'st-' + (++uid);
        n.expanded = (n === roots[0] || n.expanded) ? true : n.expanded === true;
        prepare(n.children);
      });
    }
    prepare(roots);

    function closeDrawer() {
      dossier.classList.remove('st-visible');
      backdrop.classList.remove('st-visible');
      dossier.setAttribute('aria-hidden','true');
    }

    function openDrawer(node) {
      const link = typeof node.link === 'string' ? node.link : (node.link && (node.link.url || node.link.href));
      const linkLabel = typeof node.link === 'object' && node.link ? (node.link.label || node.link.name || 'Open resource') : 'Open resource';
      dossier.innerHTML = `<div class="st-dossier-head"><h2 class="st-dossier-title"></h2><button id="dossier-close" aria-label="Close dossier">×</button></div>
        <div class="st-dossier-section"><h3>Description</h3><p class="st-description"></p></div>
        <div class="st-dossier-section"><h3>Drill</h3><p class="st-drill"></p></div>`;
      dossier.querySelector('.st-dossier-title').textContent = node.name;
      dossier.querySelector('.st-description').textContent = node.description || 'No description provided.';
      dossier.querySelector('.st-drill').textContent = node.drill || 'No drill provided.';
      if (link) {
        const a = document.createElement('a');
        a.className = 'st-dossier-link'; a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = linkLabel;
        dossier.appendChild(a);
      }
      dossier.querySelector('#dossier-close').addEventListener('click', closeDrawer);
      dossier.classList.add('st-visible'); backdrop.classList.add('st-visible'); dossier.setAttribute('aria-hidden','false');
    }

    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

    function matchSearch(node, query) {
      if (!query) return true;
      const own = (node.name + ' ' + node.description + ' ' + node.drill).toLowerCase().includes(query);
      const childMatch = node.children.some(c => matchSearch(c, query));
      return own || childMatch;
    }

    function visibleNodes(nodes, query) {
      return nodes.filter(n => matchSearch(n, query)).map(n => n);
    }

    function render() {
      closeDrawer();
      canvas.innerHTML = '';
      const query = search.value.trim().toLowerCase();
      const filteredRoots = visibleNodes(roots, query);
      const edgeByParent = new Map();
      const positions = new Map();
      let leafIndex = 0;

      function visibleChildren(n) {
        const qs = visibleNodes(n.children, query);
        return query ? qs : (n.expanded ? qs : []);
      }

      function measure(n) {
        const ch = visibleChildren(n);
        if (!ch.length) {
          positions.set(n.id, { y: leafIndex * 68 + 34, depth:0 });
          leafIndex++;
          return positions.get(n.id);
        }
        const ys = ch.map(c => {
          const p = measure(c);
          return p.y;
        });
        const y = (ys[0] + ys[ys.length - 1]) / 2;
        positions.set(n.id, { y, depth:0 });
        ch.forEach(c => edgeByParent.set(c.id, n.id));
        return positions.get(n.id);
      }

      filteredRoots.forEach(r => measure(r));

      function setDepth(n, depth) {
        positions.get(n.id).depth = depth;
        visibleChildren(n).forEach(c => setDepth(c, depth + 1));
      }
      filteredRoots.forEach(r => setDepth(r, 0));

      const height = Math.max(canvas.clientHeight || 0, leafIndex * 68 + 70, 500);
      const maxDepth = Math.max(0, ...Array.from(positions.values(), p => p.depth));
      const width = Math.max(canvas.clientWidth || 0, (maxDepth + 1) * 220 + 240);

      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('class','st-links'); svg.setAttribute('width',width); svg.setAttribute('height',height);
      svg.setAttribute('viewBox','0 0 '+width+' '+height);
      canvas.appendChild(svg);

      function paint(n) {
        const p = positions.get(n.id);
        const x = 24 + p.depth * 220;
        const y = p.y;
        const node = document.createElement('div');
        const hasChildren = visibleChildren(n).length > 0;
        node.className = 'st-node' + (n.expanded && !query ? ' st-open' : '') + (!n.children.length ? ' st-leaf' : '');
        node.style.left = x + 'px'; node.style.top = (y - 22) + 'px';
        node.setAttribute('role','button'); node.setAttribute('tabindex','0');
        if (hasChildren || n.children.length) {
          const chevron = document.createElement('span'); chevron.className = 'st-chevron'; chevron.textContent = '›'; node.appendChild(chevron);
        }
        const label = document.createElement('span'); label.className = 'st-label'; label.textContent = n.name; node.appendChild(label);

        const activate = () => {
          if (n.children.length) {
            n.expanded = !n.expanded;
            render();
          } else openDrawer(n);
        };
        node.addEventListener('click', activate);
        node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }});
        canvas.appendChild(node);

        visibleChildren(n).forEach(c => {
          const cp = positions.get(c.id);
          const cx = 24 + cp.depth * 220;
          const cy = cp.y;
          const path = document.createElementNS('http://www.w3.org/2000/svg','path');
          const x1 = x + 150, y1 = y, x2 = cx, y2 = cy;
          const mx = x1 + (x2 - x1) * 0.5;
          path.setAttribute('d',`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
          path.setAttribute('class','st-link');
          svg.appendChild(path);
          paint(c);
        });
      }

      filteredRoots.forEach(paint);
    }

    let timer;
    search.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const q = search.value.trim().toLowerCase();
        if (q) {
          function expandMatches(nodes) {
            nodes.forEach(n => {
              if (matchSearch(n, q)) n.expanded = true;
              expandMatches(n.children);
            });
          }
          expandMatches(roots);
        }
        render();
      }, 80);
    });

    render();
  });
})();
