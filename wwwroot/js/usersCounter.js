// create connection
var connectionUserCount = new signalR.HubConnectionBuilder().withUrl("/hubs/userCount", signalR.HttpTransportType.WebSockets).build();

// connect to methods that hub invokes aka receive notifcation from hub
connectionUserCount.on("updateTotalViews", (value) => {
    let newCountSpan = document.getElementById("totalViewsCounter");
    newCountSpan.innerText = value.toString();
});

connectionUserCount.on("updateTotalUsers", (value) => {
    let usersCountSpan = document.getElementById("totalUsersCounter");
    usersCountSpan.innerText = value.toString();
}); 

// invoke hub methods aka send notification to hub
function newWindowLoadedOnClient() {
    //connectionUserCount.invoke("NewWindowLoaded").then((value) => { console.log(value) });
    connectionUserCount.invoke("NewWindowLoaded", "siva").then((value) => { console.log(value) });
}

// start connection
function fulfilled() {
    console.log("Connection to user hub successful");
    newWindowLoadedOnClient();
}

function rejected() {
    console.log("Connection to user hub failed");
}

connectionUserCount.start().then(fulfilled, rejected);