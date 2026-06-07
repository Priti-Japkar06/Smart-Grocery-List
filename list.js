let bgContainerElement = document.createElement("div");
bgContainerElement.classList.add("bg-container");
document.body.appendChild(bgContainerElement);


let headingEl = document.createElement("h1");
headingEl.classList.add("heading");
headingEl.textContent = "Grocery List";
bgContainerElement.appendChild(headingEl);

 let listContainerEl  = document.createElement("ul");
 listContainerEl.classList.add("list-container");
 bgContainerElement.appendChild(listContainerEl);

 let groceryItems = ["Milk","Peanut Butter","Choco Chips","Tomato Sauce"];
 
 for (let groceryItem of groceryItems){
    let listItemEl = document.createElement("li");
    listItemEl.textContent = groceryItem;
    listContainerEl.appendChild(listItemEl);
 }
 
 
let checkBoxEl = document.createElement("input");
checkBoxEl.type = "checkbox";
checkBoxEl.id = "deliveryMode";
bgContainerElement.appendChild(checkBoxEl);

let labelEl = document.createElement("label");
labelEl.setAttribute("for","deliveryMode");
labelEl.classList.add("delivery-text");
labelEl.textContent = "Need Home Delivery";
bgContainerElement.appendChild(labelEl);

let breakEl = document.createElement("br");
bgContainerElement.appendChild(breakEl);



let btnEl = document.createElement("button");
btnEl.classList.add("button");
btnEl.textContent = "Proceed To Pay";
bgContainerElement.appendChild(btnEl);