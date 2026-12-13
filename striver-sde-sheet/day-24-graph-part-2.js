// Striver's SDE Sheet - Day 24: Graph Part 2
// Run: node striver-sde-sheet/day-24-graph-part-2.js

// ---------------------------------------------------------------------------
// Strongly Connected Components (Kosaraju's algorithm), directed graph.
// 1. DFS on the graph, pushing each vertex after its descendants (finish order).
// 2. Reverse every edge (transpose graph).
// 3. Pop vertices from the stack; each DFS on the transpose from an unvisited
//    vertex marks exactly one SCC.
// Time: O(V + E)   Space: O(V + E)
// ---------------------------------------------------------------------------
function kosaraju(V, adj) {
  const visited = new Array(V).fill(false);
  const stack = [];

  const dfs = (node) => {
    visited[node] = true;
    for (const it of adj[node]) if (!visited[it]) dfs(it);
    stack.push(node); // after all reachable vertices are finished
  };
  for (let i = 0; i < V; i++) if (!visited[i]) dfs(i);

  const adjT = Array.from({ length: V }, () => []);
  for (let i = 0; i < V; i++) {
    visited[i] = false;
    for (const it of adj[i]) adjT[it].push(i); // reversed edge
  }

  const dfsTranspose = (node, component) => {
    visited[node] = true;
    component.push(node);
    for (const it of adjT[node]) if (!visited[it]) dfsTranspose(it, component);
  };

  const components = [];
  while (stack.length > 0) {
    const node = stack.pop();
    if (!visited[node]) {
      const component = [];
      dfsTranspose(node, component);
      components.push(component);
    }
  }
  return components;
}

// Number of SCCs (what the original exercise printed).
function countSCC(V, adj) {
  return kosaraju(V, adj).length;
}

module.exports = { kosaraju, countSCC };

if (require.main === module) {
  const V = 5;
  const edges = [[1, 0], [0, 2], [2, 1], [0, 3], [3, 4]];
  const adj = Array.from({ length: V }, () => []);
  for (const [u, v] of edges) adj[u].push(v);
  console.log('Number of strongly connected components:', countSCC(V, adj)); // 3
  console.log('Components:', JSON.stringify(kosaraju(V, adj))); // [[0,1,2],[3],[4]]
}
