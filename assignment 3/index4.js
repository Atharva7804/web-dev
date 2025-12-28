let text = "JavaScript is a very powerful language";

let vowels = 0, consonants = 0;
let vowelSet = "aeiouAEIOU";

for (let char of text) {
  if (/[a-zA-Z]/.test(char)) {
    vowelSet.includes(char) ? vowels++ : consonants++;
  }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);