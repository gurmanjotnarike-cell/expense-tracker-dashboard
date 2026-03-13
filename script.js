let input = JSON.parse(localStorage.getItem("transactions")) || [];
let chartInstance = null;


function storing(){

let name = document.getElementById("name").value;
let price = parseFloat(document.getElementById("price").value);
let select = document.getElementById("option");
let option = select.options[select.selectedIndex].textContent;

if(name.trim() === "" || isNaN(price) || option === ""){
alert("Please fill all fields");
return;
}

let entry = {
name: name,
price: price,
option: option
};

input.unshift(entry);

localStorage.setItem("transactions", JSON.stringify(input));

document.getElementById("name").value = "";
document.getElementById("price").value = "";
document.getElementById("option").value = "";

updateUI();
}


function displayUsers(){

let output = document.getElementById("output");
if(!output) return;

output.innerHTML = "";

let itemsToShow = input.slice(0,3);

for(let i=0;i<itemsToShow.length;i++){

output.innerHTML += `
<tr>
<td>${itemsToShow[i].name}</td>
<td>${itemsToShow[i].option}</td>
<td>$${itemsToShow[i].price}</td>
<td><button onclick="deleteEntry(${i})">Delete</button></td>
</tr>
`;

}

}


function displayAll(){

let outputAll = document.getElementById("outputAll");
if(!outputAll) return;

outputAll.innerHTML = "";

for(let i=0;i<input.length;i++){

outputAll.innerHTML += `
<tr>
<td>${input[i].name}</td>
<td>${input[i].option}</td>
<td>$${input[i].price}</td>
<td><button onclick="deleteEntry(${i})">Delete</button></td>
</tr>
`;

}

}


function deleteEntry(index){

input.splice(index,1);

localStorage.setItem("transactions", JSON.stringify(input));

updateUI();

}


function totaling(){

let totalAmount = document.getElementById("totalAmount");
if(!totalAmount) return;

let total = 0;

for(let i=0;i<input.length;i++){
total += input[i].price;
}

totalAmount.innerHTML = "$ " + total.toFixed(2);

}


function catagory(){

let outputa = document.getElementById("outputa");
let outputb = document.getElementById("outputb");
let outputc = document.getElementById("outputc");
let outputd = document.getElementById("outputd");
let outpute = document.getElementById("outpute");

if(!outputa || !outputb || !outputc || !outputd || !outpute) return;

let t_housing = 0;
let t_food = 0;
let t_trans = 0;
let t_bills = 0;
let t_shopping = 0;

for(let i=0;i<input.length;i++){

if(input[i].option === "Housing") t_housing += input[i].price;
if(input[i].option === "Food") t_food += input[i].price;
if(input[i].option === "Transportation") t_trans += input[i].price;
if(input[i].option === "Bills & Subscriptions") t_bills += input[i].price;
if(input[i].option === "Shopping / Personal") t_shopping += input[i].price;

}

outputa.innerHTML = "$" + t_housing;
outputb.innerHTML = "$" + t_food;
outputc.innerHTML = "$" + t_trans;
outputd.innerHTML = "$" + t_bills;
outpute.innerHTML = "$" + t_shopping;

}


function dashboard(){

let dashboardTable = document.getElementById("dashboardTable");
if(!dashboardTable) return;

dashboardTable.innerHTML = "";

let sorted = [...input];

sorted.sort((a,b)=>b.price-a.price);

for(let i=0;i<sorted.length;i++){

dashboardTable.innerHTML += `
<tr>
<td>${sorted[i].name}</td>
<td>${sorted[i].option}</td>
<td>$${sorted[i].price}</td>
</tr>
`;

}

}


function showChart(){

const ctx = document.getElementById("myChart");
if(!ctx) return;

let t_housing=0,t_food=0,t_trans=0,t_bills=0,t_shopping=0;

for(let i=0;i<input.length;i++){

if(input[i].option==="Housing") t_housing+=input[i].price;
if(input[i].option==="Food") t_food+=input[i].price;
if(input[i].option==="Transportation") t_trans+=input[i].price;
if(input[i].option==="Bills & Subscriptions") t_bills+=input[i].price;
if(input[i].option==="Shopping / Personal") t_shopping+=input[i].price;

}

if(chartInstance){
chartInstance.destroy();
}

chartInstance = new Chart(ctx,{
type:'doughnut',
data:{
labels:['Housing','Food','Transportation','Bills & Subscriptions','Shopping / Personal'],
datasets:[{
data:[t_housing,t_food,t_trans,t_bills,t_shopping],
backgroundColor:['green','red','blue','pink','yellow']
}]
},
options:{
responsive:true,
plugins:{
legend:{display:false}
}
}
});

}


function updateUI(){

displayUsers();
displayAll();
catagory();
dashboard();
showChart();
totaling();

}


updateUI();