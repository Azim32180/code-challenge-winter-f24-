// NOTE: These are only SOME of many ways to solve this problem!

// UNNECESSARILY complicated hom solution
const solution = (logs) => {
  return logs.reduce((res,v) => {
    const [cmd,arg] = v.split(' ');
    if (cmd === 'switch') res.current = arg;
    if (cmd === 'push') {
      if (res.branches[res.current] === undefined) {
        res.branches[res.current] = new Set();
      }
      res.branches[res.current].add(arg);
      const count = res.branches[res.current].size;
      if (res.largest.name === '' || count > res.largest.size) {
        res.largest.name = res.current;
        res.largest.size = count;
      }
    }
    return res;
  },
    // initial state
    {
      largest: { name: '', size: 0 },
      current: '',
      branches: {}
    }
  ).largest.name; // return only the largest's branch name
}

// pure loops
const solution = (logs) => {
  let largestSize = 0;
  let largestBranch = null;
  let currBranch = null;
  const branchMap = {};
  
  for (const l of logs) {
    const [cmd, arg] = l.split(' ');
    
    if (cmd === 'switch') {
      currBranch = arg;
      branchMap[currBranch] = branchMap[currBranch] || new Set();
    } else { // 'push'
      const currFiles = branchMap[currBranch];
      currFiles.add(arg);

      if (currFiles.size > largestSize) {
        largestSize = currFiles.size;
        largestBranch = currBranch;
      }
    }
  }

  return largestBranch;
}
