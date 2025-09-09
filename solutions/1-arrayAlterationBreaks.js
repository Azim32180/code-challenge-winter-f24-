// NOTE: These are only SOME of many ways to solve this problem!

// hom
const solution = (numbers) => {
  if (numbers.length <= 1) return -1;
  let [e, o] = [numbers[0], numbers[1]];
  return numbers.findIndex((v,i) => {
    if (i%2 === 0 && v !== e) return true;
    if (i%2 !== 0 && v !== o) return true;
  })
}

// pure loops
const solution = (numbers) => {
  if (numbers.length <= 1) return -1;

  const [even, odd] = [numbers[0], numbers[1]];
  for (let i = 2; i < numbers.length; ++i) {
    if (i % 2 === 0 && even !==  numbers[i]) return i;
    if (i % 2 !== 0 && odd !== numbers[i]) return i;
  }

  return -1;
}
