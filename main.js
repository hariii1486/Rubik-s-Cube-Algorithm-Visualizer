const facts = [

"Every Rubik's Cube can be solved in 20 moves or fewer.",

"The Rubik's Cube has over 43 quintillion possible configurations.",

"The cube was invented in 1974 by Ernő Rubik.",

"The original name was the Magic Cube.",

"More than 500 million cubes have been sold worldwide.",

"The center pieces never change relative position.",

"Blindfolded solving is an official speedcubing event.",

"Many algorithms have names such as Sune and Niklas.",

"Speedcubers regularly solve cubes in under 10 seconds.",

"God's Number for the Rubik's Cube is 20."

];

const factElement = document.getElementById("fact");

let currentFact = 0;

factElement.textContent = facts[currentFact];

setInterval(() => {

    currentFact++;

    if(currentFact >= facts.length){
        currentFact = 0;
    }

    factElement.textContent = facts[currentFact];

}, 5000);