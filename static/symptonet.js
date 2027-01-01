// SymptoNet search, running entirely in the browser.
// Port of reference/python-tools/analytics.py. Data: static/nodes.csv, static/edges.csv.

function parseRows(csv) {
  // The two CSV files contain no quoted fields.
  return csv.trim().split(/\r?\n/).slice(1).map(line => line.split(","));
}

function buildSymptonet(nodesCsv, edgesCsv) {
  const labels = new Map();      // id → label
  const labelToId = new Map();   // lower-case label → id
  const neighbours = new Map();  // id → Map(neighbour id → weight)

  for (const [id, label] of parseRows(nodesCsv)) {
    labels.set(id, label);
    labelToId.set(label.toLowerCase(), id);
    neighbours.set(id, new Map());
  }
  // Edge ids are 1-based in the CSV, node ids are 0-based.
  for (const [source, target, weight] of parseRows(edgesCsv)) {
    const a = String(source - 1), b = String(target - 1);
    neighbours.get(a).set(b, Number(weight));
    neighbours.get(b).set(a, Number(weight));
  }
  return { labels, labelToId, neighbours };
}

function searchSymptonet(graph, rawQuery) {
  const { labels, labelToId, neighbours } = graph;
  const query = rawQuery.trim().toLowerCase();
  if (!query) return { error: "Please type a node name." };

  // Exact match first, then partial
  let center = labelToId.get(query);
  if (center === undefined) {
    for (const [label, id] of labelToId) {
      if (label.includes(query)) { center = id; break; }
    }
  }
  if (center === undefined) return { error: `No node found for '${query}'.` };

  const first = new Set(neighbours.get(center).keys());
  const second = new Set();
  for (const id of first) {
    for (const next of neighbours.get(id).keys()) {
      if (next !== center && !first.has(next)) second.add(next);
    }
  }

  // Circular layout: center → 1st ring → 2nd ring
  const nodes = [];
  const addRing = (ids, radius, color, size) => ids.forEach((id, i) => {
    const angle = 2 * Math.PI * i / ids.length;
    nodes.push({
      id, label: labels.get(id), color, size,
      x: 400 + radius * Math.cos(angle),
      y: 300 + radius * Math.sin(angle),
    });
  });
  addRing([center], 0, "#d69799", 16);
  addRing([...first], 160, "#ccdaa6", 10);
  addRing([...second], 290, "#98b4c8", 7);

  // Only edges between visible nodes, each once
  const edges = [];
  const done = new Set();
  for (const { id } of nodes) {
    done.add(id);
    for (const [other, weight] of neighbours.get(id)) {
      if (!done.has(other) && (other === center || first.has(other) || second.has(other))) {
        edges.push({ src: id, tgt: other, weight });
      }
    }
  }
  return { node_label: labels.get(center), nodes, edges };
}

async function loadSymptonet() {
  const [nodesCsv, edgesCsv] = await Promise.all(
    ["/static/nodes.csv", "/static/edges.csv"].map(async url => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Could not load ${url} (${res.status})`);
      return res.text();
    }));
  return buildSymptonet(nodesCsv, edgesCsv);
}
