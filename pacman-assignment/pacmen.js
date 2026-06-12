// TODO: Set the initial x and y position of Pacman
var pos = { x: 350, y: 275 };

// Array to hold all Pacman instances
var pacmen = [];

function PacMan(i) {
    // TODO: Initialize velocity with x and y direction (hint: use random direction)
    this.velocity = getRandomVelocity();
    
    // TODO: Set the starting position for this Pacman
    this.x = pos.x;
    this.y = pos.y;
    
    // Create the Pacman element
    this.element = document.createElement("img");
    this.element.src = "images/PacMan1.png";
    this.element.width = 50;
    this.element.height = 50;
    this.element.style.position = "absolute";
    this.element.style.left = this.x + "px";
    this.element.style.top = this.y + "px";
    
    document.getElementById("game-container").appendChild(this.element);
}

function makeOne() {
    // TODO: Create a new PacMan instance
    // TODO: Add it to the pacmen array
    // Hint: new PacMan(pacmen.length);
    pacmen.push(new PacMan(pacmen.length));
}

// TODO: Update the position of each Pacman
// This function should move each Pacman based on velocity
// and bounce them off the walls
function update() {
    // TODO: Loop through all pacmen
    for (let i = 0; i < pacmen.length; i++) {
        // TODO: Update their position
        pacmen[i].x += pacmen[i].velocity.x;
        pacmen[i].y += pacmen[i].velocity.y;
        
        // TODO: Check for wall collisions and bounce
        pacmen[i].velocity = checkCollisions(pacmen[i]);
        
        // TODO: Update the image position on screen
        pacmen[i].element.style.left = pacmen[i].x + "px";
        pacmen[i].element.style.top = pacmen[i].y + "px";
    }
    
    // TODO: Call this function repeatedly using setInterval or requestAnimationFrame
    requestAnimationFrame(update);
}

// TODO: Helper function to check if Pacman hit a wall
// Returns the new velocity after bouncing
function checkCollisions(pacman) {
    // TODO: Check left and right walls
    if (pacman.x <= 0 || pacman.x >= 750) {
        pacman.velocity.x = -pacman.velocity.x;
    }
    
    // TODO: Check top and bottom walls
    if (pacman.y <= 0 || pacman.y >= 550) {
        pacman.velocity.y = -pacman.velocity.y;
    }
    
    // TODO: Return new velocity
    return pacman.velocity;
}

// TODO: Helper function to get a random velocity
function getRandomVelocity() {
    // TODO: Return a random velocity with x and y between -2 and 2
    // Hint: Use Math.random()
    return {
        x: Math.random() * 4 - 2,
        y: Math.random() * 4 - 2
    };
}
