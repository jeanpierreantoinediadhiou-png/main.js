
function inverserChaine(chaine) {
  return chaine.split('').reverse().join('');
}

console.log(inverserChaine("Bonjour"))



function compterCaracteres(chaine) {
  return chaine.length;
}
console.log(compterCaracteres("ChatGPT")); 


function majusculesMots(phrase) {
  return phrase
    .split(' ')
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(' ');
}
console.log(majusculesMots("bonjour tout le monde"))
function trouverMaximum(tab) {
  return Math.max(...tab);
}

function trouverMinimum(tab) {
  return Math.min(...tab);
}

console.log(trouverMaximum([2, 5, 9, 1])); 
console.log(trouverMinimum([2, 5, 9, 1])); 



function sommeTableau(tab) {
  return tab.reduce((acc, val) => acc + val, 0);
}

console.log(sommeTableau([1, 2, 3, 4])); 



function filtrerTableau(tab, condition) {
  return tab.filter(condition);
}
console.log(filtrerTableau([2, 6, 8, 3, 10], x => x > 5)); 


function factorielle(n) {
  if (n < 0) return "La factorielle n'existe pas pour les nombres négatifs";
  if (n === 0) return 1;
  return n * factorielle(n - 1);
}

console.log(factorielle(5)); 



function estPremier(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(estPremier(7)); 
console.log(estPremier(9)); 



function fibonacci(n) {
  let suite = [0, 1];
  for (let i = 2; i < n; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite.slice(0, n);
}

console.log(fibonacci(10)); 
