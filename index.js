let container = document.getElementById("container");

let box1 = document.createElement("div");
let box2 = document.createElement("div");
let box3 = document.createElement("div");

box1.className = "box";

container.appendChild(box1);

box1.style.fontSize = "60px";
box1.style.color = "#73ff00ff";
box1.style.fontWeight = "bold"

container.appendChild(box2);

box2.style.fontSize = "40px";
box2.style.color = "#73ff00ff";
box2.style.fontWeight = "300"

container.appendChild(box3);

box3.style.fontSize = "25px";
box3.style.color = "#f8faf8ff";
box3.style.fontWeight = "300"

console.log(container);


let Watch=()=>{
    let date = new Date();
    let hour = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let day = date.getDay();

    let todayDate = date.toLocaleDateString();

    let days = ["Sunday" , "Monday" , "Tuesday" , "Wednesday" , "Thursday" , "Friday" , "Saturday"];
    // console.log(days[day]);

    let time = `${hour} : ${minutes} : ${seconds}`;
    box1.innerHTML = time;
    box2.innerHTML = todayDate;
    box3.innerHTML = days[day];

};

setInterval(()=>{
   Watch();
},1000);
