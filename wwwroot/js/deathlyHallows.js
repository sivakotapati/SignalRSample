let cloakCountSpan = document.getElementById("cloakCounter");
let stoneCountSpan = document.getElementById("stoneCounter");
let wandCountSpan = document.getElementById("wandCounter");

// create connection
var connectionDeathlyHallows = new signalR.HubConnectionBuilder().withUrl("/hubs/deathlyHallows").build();

// connect to methods that hub invokes aka receive notifcation from hub
connectionDeathlyHallows.on("updateDeathlyHallowCount", (cloakCount, stoneCount, wandCount) => {
    
    cloakCountSpan.innerText = cloakCount.toString();
    stoneCountSpan.innerText = stoneCount.toString();
    wandCountSpan.innerText = wandCount.toString();
});

// start connection
function fulfilled() {
    console.log("Connection to user hub successful");

    connectionDeathlyHallows.invoke("GetRaceStatus").then((raceCounter) => {
        cloakCountSpan.innerText = raceCounter.cloak.toString();
        stoneCountSpan.innerText = raceCounter.stone.toString();
        wandCountSpan.innerText = raceCounter.wand.toString();
    });
}

function rejected() {
    console.log("Connection to user hub failed");
}

connectionDeathlyHallows.start().then(fulfilled, rejected);