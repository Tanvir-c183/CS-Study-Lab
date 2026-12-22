(() => {
  const TOOLS = [
    { id: "dynamic-programming", name: "Dynamic Programming Solver", subject: "DAA", type: "Solver", icon: "🧮", path: "tools/daa/dynamic-programming/", topics: "0/1 Knapsack, LCS, Matrix Chain, Edit Distance, Floyd-Warshall" },
    { id: "greedy-algorithms", name: "Greedy Algorithm Solver", subject: "DAA", type: "Solver", icon: "⚡", path: "tools/daa/greedy-algorithms/", topics: "Prim's, Kruskal's MST, Huffman Coding, Fractional Knapsack" },
    { id: "activity-selection", name: "Activity Selection Solver", subject: "DAA", type: "Solver", icon: "📊", path: "tools/daa/activity-selection/", topics: "Interval Scheduling, Earliest Finish Time, Greedy Proof" },
    { id: "graham-scan", name: "DAA Unit IV & Graham Scan Lab", subject: "DAA", type: "Visualizer", icon: "📐", path: "tools/daa/graham-scan/", topics: "Graham Scan, Convex Hull, Master Theorem, Divide & Conquer, Backtracking" },
    { id: "go-back-n", name: "Go-Back-N ARQ Simulator", subject: "Computer Networks", type: "Simulator", icon: "📡", path: "tools/computer-networks/go-back-n/", topics: "Sliding Window, Cumulative ACK, Timeouts, Retransmissions" },
    { id: "selective-repeat", name: "Selective Repeat ARQ", subject: "Computer Networks", type: "Simulator", icon: "🔄", path: "tools/computer-networks/selective-repeat/", topics: "Receiver Buffer, Individual ACK/NAK, Window Size" },
    { id: "stop-and-wait", name: "Stop-and-Wait ARQ", subject: "Computer Networks", type: "Simulator", icon: "⏳", path: "tools/computer-networks/stop-and-wait/", topics: "RTT, Utilization, Sequence 0/1, Timeout Recovery" },
    { id: "cidr-vlsm", name: "CIDR / VLSM Workbench", subject: "Computer Networks", type: "Solver", icon: "🌐", path: "tools/computer-networks/cidr-vlsm/", topics: "IPv4 Subnetting, Classful/Classless, Prefix Masks, VLSM" },
    { id: "crc", name: "CRC Simulator", subject: "Computer Networks", type: "Solver", icon: "🧩", path: "tools/computer-networks/crc/", topics: "Polynomial Division, Modulo-2 XOR, Error Detection" },
    { id: "hamming-code", name: "Hamming Code Simulator", subject: "Computer Networks", type: "Solver", icon: "🔢", path: "tools/computer-networks/hamming-code/", topics: "Parity Bits, Syndrome Detection, Single-Bit Correction" },
    { id: "ethernet-wifi-visualizer", name: "Ethernet / Wi-Fi Visualizer", subject: "Computer Networks", type: "Visualizer", icon: "📶", path: "tools/computer-networks/ethernet-wifi-visualizer/", topics: "802.3 vs 802.11, CSMA/CD, CSMA/CA, 4-Address Frames" },
    { id: "collision-broadcast-domain", name: "Collision & Broadcast Domain", subject: "Computer Networks", type: "Visualizer", icon: "🔗", path: "tools/computer-networks/collision-broadcast-domain/", topics: "Hub, Switch, Router, VLAN Topology Segmentation" },
    { id: "dns-hierarchy", name: "Network Domain Explorer", subject: "Computer Networks", type: "Visualizer", icon: "🗺️", path: "tools/computer-networks/dns-hierarchy/", topics: "DNS Hierarchy, Root/TLD/Authoritative, Recursive Lookup" }
  ];

  const PROGRESS_KEY = "cs_study_lab_studied_v1";
  const RECENT_KEY = "cs_study_lab_recent_v1";

  function getRootPrefix() {
    const p = window.location.pathname;
    return p.includes("/tools/") ? "../../../" : "./";
  }

  function detectCurrentTool() {
    const p = window.location.pathname;
    return TOOLS.find(t => p.includes("/" + t.id + "/")) || null;
  }

  function readSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return Array.isArray(JSON.parse(raw)) ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function writeList(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch {}
  }

  function recordRecent(id) {
    if (!id) return;
    const list = readSet(RECENT_KEY).filter(x => x !== id);
    list.unshift(id);
    writeList(RECENT_KEY, list.slice(0, 6));
  }

  function ensureFavicon() {
    if (document.querySelector('link[rel~="icon"]')) return;
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="%232563eb"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="system-ui,sans-serif" font-weight="900" font-size="28">CS</text></svg>';
    document.head.appendChild(link);
  }

  function init() {
    ensureFavicon();
    const current = detectCurrentTool();
    if (!current) return;

    recordRecent(current.id);
    const root = getRootPrefix();
    let studied = new Set(readSet(PROGRESS_KEY));

    const style = document.createElement("style");
    style.textContent = `
      #csl-topbar {
        background: #0b1120;
        color: #e2e8f0;
        border-bottom: 1px solid #1e293b;
        font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 12px;
        position: relative;
        z-index: 60;
      }
      #csl-topbar-inner {
        max-width: 1280px;
        margin: 0 auto;
        padding: 7px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .csl-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
      .csl-home {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #93c5fd;
        font-weight: 700;
        text-decoration: none;
        padding: 3px 8px;
        border-radius: 6px;
        background: rgba(37, 99, 235, 0.14);
        border: 1px solid rgba(59, 130, 246, 0.3);
        transition: background 0.15s;
        white-space: nowrap;
      }
      .csl-home:hover { background: rgba(37, 99, 235, 0.28); color: #fff; }
      .csl-crumb { color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .csl-crumb strong { color: #f8fafc; font-weight: 600; }
      .csl-actions { display: flex; align-items: center; gap: 8px; }
      .csl-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 6px;
        border: 1px solid #334155;
        background: #1e293b;
        color: #e2e8f0;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s;
      }
      .csl-btn:hover { background: #334155; color: #fff; }
      .csl-btn.studied {
        background: rgba(16, 185, 129, 0.18);
        border-color: rgba(16, 185, 129, 0.5);
        color: #6ee7b7;
      }
      .csl-kbd {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        padding: 1px 5px;
        border-radius: 4px;
        background: #0f172a;
        border: 1px solid #475569;
        color: #94a3b8;
      }
      #csl-modal-backdrop {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(2, 6, 23, 0.72);
        backdrop-filter: blur(4px);
        padding: 64px 16px 16px;
        align-items: flex-start;
        justify-content: center;
      }
      #csl-modal-backdrop.open { display: flex; }
      #csl-modal {
        width: min(640px, 100%);
        background: #0f172a;
        color: #f8fafc;
        border: 1px solid #334155;
        border-radius: 14px;
        box-shadow: 0 25px 50px -12px rgba(0,0,0,0.6);
        overflow: hidden;
        font-family: Inter, system-ui, -apple-system, sans-serif;
      }
      #csl-modal-input {
        width: 100%;
        box-sizing: border-box;
        padding: 14px 16px;
        background: #0f172a;
        border: none;
        border-bottom: 1px solid #1e293b;
        color: #f8fafc;
        font-size: 14px;
        outline: none;
      }
      #csl-modal-list { max-height: 380px; overflow-y: auto; padding: 8px; }
      .csl-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 9px 12px;
        border-radius: 8px;
        text-decoration: none;
        color: #e2e8f0;
        transition: background 0.12s;
      }
      .csl-item:hover, .csl-item.active { background: #1e293b; }
      .csl-item-title { font-weight: 600; font-size: 13px; color: #f8fafc; }
      .csl-item-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }
      .csl-badge {
        font-size: 10px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .csl-badge.daa { background: rgba(59,130,246,0.18); color: #93c5fd; }
      .csl-badge.cn { background: rgba(16,185,129,0.18); color: #6ee7b7; }
    `;
    document.head.appendChild(style);

    const bar = document.createElement("div");
    bar.id = "csl-topbar";
    bar.innerHTML = `
      <div id="csl-topbar-inner">
        <div class="csl-left">
          <a class="csl-home" href="${root}index.html">← CS Study Lab</a>
          <span class="csl-crumb">${current.subject} / <strong>${current.name}</strong></span>
        </div>
        <div class="csl-actions">
          <button type="button" class="csl-btn" id="csl-studied-btn"></button>
          <button type="button" class="csl-btn" id="csl-switch-btn">Switch Tool <span class="csl-kbd">⌘K</span></button>
        </div>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    const studiedBtn = document.getElementById("csl-studied-btn");
    function renderStudied() {
      const done = studied.has(current.id);
      studiedBtn.classList.toggle("studied", done);
      studiedBtn.textContent = done ? "✓ Studied" : "Mark Studied";
    }
    studiedBtn.addEventListener("click", () => {
      if (studied.has(current.id)) studied.delete(current.id);
      else studied.add(current.id);
      writeList(PROGRESS_KEY, Array.from(studied));
      renderStudied();
    });
    renderStudied();

    const backdrop = document.createElement("div");
    backdrop.id = "csl-modal-backdrop";
    backdrop.innerHTML = `
      <div id="csl-modal" role="dialog" aria-label="Switch CS Study Lab tool">
        <input id="csl-modal-input" type="search" placeholder="Jump to any DAA solver or CN visualizer..." autocomplete="off" />
        <div id="csl-modal-list"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const modalInput = document.getElementById("csl-modal-input");
    const modalList = document.getElementById("csl-modal-list");

    function renderList() {
      const q = modalInput.value.trim().toLowerCase();
      const filtered = TOOLS.filter(t => !q || (t.name + " " + t.subject + " " + t.topics).toLowerCase().includes(q));
      modalList.innerHTML = filtered.length
        ? filtered.map(t => `
            <a class="csl-item ${t.id === current.id ? "active" : ""}" href="${root + t.path}">
              <div>
                <div class="csl-item-title">${t.icon} ${t.name}${studied.has(t.id) ? " · ✓" : ""}</div>
                <div class="csl-item-sub">${t.topics}</div>
              </div>
              <span class="csl-badge ${t.subject === "DAA" ? "daa" : "cn"}">${t.subject}</span>
            </a>
          `).join("")
        : `<div style="padding:20px;text-align:center;color:#94a3b8;font-size:13px;">No matching tool found.</div>`;
    }

    function openModal() {
      backdrop.classList.add("open");
      modalInput.value = "";
      renderList();
      setTimeout(() => modalInput.focus(), 10);
    }

    function closeModal() {
      backdrop.classList.remove("open");
    }

    document.getElementById("csl-switch-btn").addEventListener("click", openModal);
    backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
    modalInput.addEventListener("input", renderList);
    document.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        backdrop.classList.contains("open") ? closeModal() : openModal();
      } else if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeModal();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
