const scenes = {
  start: {
    title: "The trail splits",
    text: "It starts raining halfway through your hike. You were hoping to make it to the lookout, but up ahead the trail splits. Your map is folded in the bottom of your backpack.",
    choices: [
      { label: "Check the map", nextScene: "map", checksMap: true },
      { label: "Keep walking", nextScene: "fork" },
      { label: "Head back to the car", nextScene: "car" },
    ],
  },
  map: {
    title: "Under a tree",
    text: "You step under a tree and unfold the map. The left fork goes to the lookout. The right fork goes to a little shelter. You fold the map up before it gets soaked.",
    choices: [
      { label: "Walk to the fork", nextScene: "fork" },
      { label: "Head back to the car", nextScene: "car" },
    ],
  },
  fork: {
    title: "The fallen sign",
    text: "The trail sign is lying face down in the mud. The path on the left goes uphill. Through the trees on the right, you can just make out a roof.",
    choices: [
      { label: "Take the trail to the lookout", nextScene: "lookout", requiresMap: true },
      { label: "Go see what's under the roof", nextScene: "shelter" },
      { label: "Head back to the car", nextScene: "car" },
    ],
  },
  lookout: {
    title: "The lookout",
    text: "By the time you get to the top, the rain is letting up. You can see the whole lake from here. You take one blurry picture and eat the granola bar you forgot was in your pocket.",
    choices: [],
  },
  shelter: {
    title: "The shelter",
    text: "The roof leaks in one corner, but the bench is dry. You sit down and eat your lunch while the rain hits the roof.",
    choices: [],
  },
  car: {
    title: "Back at the car",
    text: "You get back with wet socks and half a sandwich. You turn the heat on and decide to try the lookout another day.",
    choices: [],
  },
};

const sceneTitle = document.querySelector("#scene-title");
const storyText = document.querySelector("#story-text");
const choiceList = document.querySelector("#choices");

const gameState = {
  sceneId: "start",
  hasCheckedMap: false,
};

function createButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function selectChoice(choice) {
  if (choice.checksMap) {
    gameState.hasCheckedMap = true;
  }

  gameState.sceneId = choice.nextScene;
  renderScene();
  sceneTitle.focus();
}

function restartGame() {
  gameState.sceneId = "start";
  gameState.hasCheckedMap = false;
  renderScene();
  sceneTitle.focus();
}

function renderScene() {
  const scene = scenes[gameState.sceneId];
  sceneTitle.textContent = scene.title;
  storyText.textContent = scene.text;
  choiceList.replaceChildren();

  if (scene.choices.length === 0) {
    choiceList.append(createButton("Play again", restartGame));
    return;
  }

  const availableChoices = scene.choices.filter(
    (choice) => !choice.requiresMap || gameState.hasCheckedMap
  );

  for (const choice of availableChoices) {
    choiceList.append(createButton(choice.label, () => selectChoice(choice)));
  }
}

renderScene();
