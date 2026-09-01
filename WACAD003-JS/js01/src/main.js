console.log("FUNCIONOU");

const insertX = ["Caprichoso", "Touro Negro", "Boi da Estrela"];
const insertY = ["lindo", "vida", "pura poesia"];
const insertZ = ["América", "Amazônia", "Ilha Tupinambarana"];

const customName = document.getElementById('customname');
const randomize = document.querySelector('.randomize');
const story = document.querySelector('.story');

function randomValueFromArray(array){
  const random = Math.floor(Math.random()*array.length);
  return array[random];
}

const storyText = "'O :insertx: é :inserty:, ele é belo, negro da :insertz:, anjo do amor!' A Galera cantou essa com muita emoção na arena, enfrentando 36 graus celsius de calor após viajar 369 quilometros para chegar na ilha.";

randomize.addEventListener('click', result);

function result() {
  let newStory = storyText;

  const xItem = randomValueFromArray(insertX);
  const yItem = randomValueFromArray(insertY);
  const zItem = randomValueFromArray(insertZ);

  newStory = newStory.replace(':insertx:', xItem);
  newStory = newStory.replace(':inserty:', yItem);
  newStory = newStory.replace(':insertz:', zItem);

  if(customName.value !== '') {
    const name = customName.value;
    newStory = newStory.replace('A Galera', name);
  }

  if(document.getElementById("uk").checked) {
    
    const distance = Math.round(369 * 0.621371) + ' milhas';
    
    const temperature = Math.round((36 * 9 / 5) + 32) + ' fahrenheit';

    newStory = newStory.replace('36 graus celsius', temperature);
    newStory = newStory.replace('369 quilometros', distance);
  }

  story.textContent = newStory;
  story.style.visibility = 'visible';
}