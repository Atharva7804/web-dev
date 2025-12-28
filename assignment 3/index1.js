const states = [
  "Maharashtra",
  "Andhra Pradesh",
  "Odisha",
  "Uttar Pradesh",
  "Kerala",
  "Assam",
  "Bihar",
  "Tamil Nadu"
];

const result = states.filter(
  state => !["A","E","I","O","U"].includes(state[0].toUpperCase())
);

console.log(result);