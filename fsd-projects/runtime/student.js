function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  for(var layer of Object.values(scenery)){
    for(var instance of layer.instances){
      instance.x -= currentLevel.speed * (instance.scrollFactor ?? 0);
      if(layer.loopWidth > 0 && instance.x + instance.width < 0){
        instance.x += layer.loopWidth;
      }
     }
    }
   }


function generateLevel() {
  // TODO 3: Generate the current level's game objects
 for(var object of currentLevel.gameObjects) {
  create(object);
 }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind

  if (obj.type === "obstacle") {
    makeObstacle(obj);
  } else if (obj.type === "enemy") {
    makeEnemy(obj);
  } else if (obj.type === "powerup") {
    makePowerup(obj);
  } else if (obj.type === "goal") {
    makeGoal(obj);
  } else if (obj.type === "platform") {
    makePlatform(obj);
  }
}



function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
return gameObjects.filter((obj) => obj.type === type);
}



function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds

for(var object of objectList){
  object.x += object.speedX - currentLevel.speed;
  if(object.type !== "goal" && object.x + object.width < 0){
    object.toRemove = true;
  }
 }
}



function handleProjectileCollisions() {
 for(var i = 0; i < projectiles.length; i++){
  var projectile = projectiles[i];
  if(projectile.toRemove) continue;

  for(var j = 0; j < gameObjects.length; j++){
    var obj = gameObjects[i];
    if(!obj.toRemove && isCollidingWithProjectile(obj, projectile)){
      handleProjectileObjectCollision(i, j);
      break;
   }
  }
 }
}

function handleHallebotGenericCollisions() {
 
  for (var i = 0; i < gameObjects.length; i++) {
    var currentObject = gameObjects[i];
    if(obj.toRemove || obj.type === "platform" || obj.type === "goal") continue;
    if(isGenericCollision(obj)){
      handleHallebotGenericCollision(i);
    }
  }
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen

gameObjects = [];
projectiles = [];
if (currentLevelIndex < LEVELS.length -1) {
  currentLevelIndex++;
  currentLevel = LEVELS[currentLevelIndex];
  generateLevel();
}else {
  player.winConditionMet = true
}
}
