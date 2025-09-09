// NOTE: This is only ONE of many ways to solve this problem!

// sets, loops, mini-hom
const solution = (stationsA, stationsB, stationsC, origin, destination) => {
  const zoneSets = [['A',new Set(stationsA)], ['B', new Set(stationsB)], ['C', new Set(stationsC)]];
  let traversal = [];

  // determine which zones include origin and destination
  for (const [label, stations] of zoneSets) {
    if (stations.has(origin)) traversal.push(label);
    if (stations.has(destination)) traversal.push(label);
    if (traversal.length == 2) break; // early exit
  }

  if (traversal.length < 2) return ''; // either origin or destination doesn't exist

  const tickets = ['AB', 'BC', 'ABC'];
  return tickets.find(t => traversal.every(s => t.includes(s))); // return the first match
}
