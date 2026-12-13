// Striver's SDE Sheet - Day 23: Graph
// Run: node striver-sde-sheet/day-23-graph.js
// Graphs are adjacency lists: adj[u] is the array of neighbours of vertex u (0..V-1).

// Builds an adjacency list from an edge list.
function buildAdjList(V, edges, directed = false) {
  const adj = Array.from({ length: V }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    if (!directed) adj[v].push(u);
  }
  return adj;
}

// ---------------------------------------------------------------------------
// Depth-First Search: go as deep as possible before backtracking. The outer
// loop also covers disconnected components.
// Time: O(V + E)   Space: O(V)
// ---------------------------------------------------------------------------
function dfsTraversal(V, adj, start = 0) {
  const visited = new Array(V).fill(false);
  const order = [];
  const visit = (vertex) => {
    visited[vertex] = true;
    order.push(vertex);
    for (const neighbor of adj[vertex]) {
      if (!visited[neighbor]) visit(neighbor);
    }
  };
  visit(start);
  for (let i = 0; i < V; i++) {
    if (!visited[i]) visit(i);
  }
  return order;
}

// ---------------------------------------------------------------------------
// Breadth-First Search from vertex 0: visit neighbours level by level with a
// queue; mark a vertex visited when it is enqueued.
// Time: O(V + E)   Space: O(V)
// ---------------------------------------------------------------------------
function bfsTraversal(V, adj) {
  const queue = [0];
  const order = [];
  const visited = new Array(V).fill(false);
  visited[0] = true;
  while (queue.length !== 0) {
    const vertex = queue.shift();
    order.push(vertex);
    for (const neighbor of adj[vertex]) {
      if (!visited[neighbor]) {
        visited[neighbor] = true;
        queue.push(neighbor);
      }
    }
  }
  return order;
}

// ---------------------------------------------------------------------------
// Detect a cycle in an undirected graph using DFS: reaching an already
// visited vertex that is not the parent means there is a cycle.
// Time: O(V + E)   Space: O(V)
// ---------------------------------------------------------------------------
function hasCycleUndirectedDFS(V, adj) {
  const visited = new Array(V).fill(false);
  // fixed: the parent is passed as a vertex number (it used to be indexed like an array)
  const dfs = (v, parent) => {
    visited[v] = true;
    for (const neighbor of adj[v]) {
      if (!visited[neighbor]) {
        if (dfs(neighbor, v)) return true;
      } else if (neighbor !== parent) {
        return true;
      }
    }
    return false;
  };
  for (let i = 0; i < V; i++) {
    if (!visited[i] && dfs(i, -1)) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Detect a cycle in an undirected graph using BFS: store (vertex, parent) in
// the queue; a visited neighbour other than the parent closes a cycle.
// Time: O(V + E)   Space: O(V)
// ---------------------------------------------------------------------------
function hasCycleUndirectedBFS(V, adj) {
  const visited = new Array(V).fill(false);
  const bfs = (src) => {
    const queue = [[src, -1]];
    visited[src] = true;
    while (queue.length > 0) {
      const [vertex, parent] = queue.shift();
      for (const neighbor of adj[vertex]) {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          queue.push([neighbor, vertex]);
        } else if (neighbor !== parent) {
          return true;
        }
      }
    }
    return false;
  };
  for (let v = 0; v < V; v++) {
    if (!visited[v] && bfs(v)) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Topological Sort using BFS (Kahn's algorithm) for a DAG: repeatedly take a
// vertex with in-degree 0 and decrease the in-degree of its neighbours.
// Time: O(V + E)   Space: O(V)
// ---------------------------------------------------------------------------
function topoSortBFS(V, adj) {
  const indegree = new Array(V).fill(0);
  for (let u = 0; u < V; u++) for (const v of adj[u]) indegree[v]++;
  const queue = [];
  for (let i = 0; i < V; i++) if (indegree[i] === 0) queue.push(i);
  const order = [];
  while (queue.length > 0) {
    const vertex = queue.shift();
    order.push(vertex);
    for (const neighbor of adj[vertex]) {
      indegree[neighbor]--;
      if (indegree[neighbor] === 0) queue.push(neighbor);
    }
  }
  return order;
}

// ---------------------------------------------------------------------------
// Topological Sort using DFS: push a vertex on the stack after all of its
// descendants; the reversed stack is a topological order.
// Time: O(V + E)   Space: O(V)
// ---------------------------------------------------------------------------
function topoSortDFS(V, adj) {
  const visited = new Array(V).fill(false);
  const stack = [];
  const visit = (node) => {
    // fixed: already visited vertices were visited again (duplicates / endless recursion)
    if (visited[node]) return;
    visited[node] = true;
    for (const neighbor of adj[node]) visit(neighbor);
    stack.push(node);
  };
  for (let node = 0; node < V; node++) visit(node);
  return stack.reverse();
}

module.exports = {
  buildAdjList,
  dfsTraversal,
  bfsTraversal,
  hasCycleUndirectedDFS,
  hasCycleUndirectedBFS,
  topoSortBFS,
  topoSortDFS,
};

if (require.main === module) {
  const tree = buildAdjList(6, [[0, 1], [0, 2], [1, 3], [2, 4], [4, 5]]);
  console.log('DFS from 0:', dfsTraversal(6, tree).join(' ')); // 0 1 3 2 4 5

  const directed = buildAdjList(5, [[0, 1], [0, 2], [0, 3], [2, 4]], true);
  console.log('BFS from 0:', bfsTraversal(5, directed).join(' ')); // 0 1 2 3 4

  const square = buildAdjList(4, [[0, 1], [1, 2], [2, 3], [3, 0]]);
  console.log('Cycle (DFS) in tree / square:', hasCycleUndirectedDFS(6, tree), hasCycleUndirectedDFS(4, square)); // false true
  console.log('Cycle (BFS) in tree / square:', hasCycleUndirectedBFS(6, tree), hasCycleUndirectedBFS(4, square)); // false true

  const dag = buildAdjList(4, [[0, 1], [0, 2], [1, 3], [2, 3]], true);
  console.log('Topological sort (BFS):', topoSortBFS(4, dag).join(' ')); // 0 1 2 3
  console.log('Topological sort (DFS):', topoSortDFS(4, dag).join(' ')); // 0 2 1 3
}
