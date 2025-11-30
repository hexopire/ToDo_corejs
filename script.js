
const inputBox= document.getElementById("input-box");
const listcontainer=document.getElementById("list-container");

function addTask(){
    if(inputBox.value === ''){
        alert("You must write something");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;

        // --- NEW CODE START ---
        
        // 1. Create the Wrapper DIV
        let spanContainer = document.createElement("div");
        spanContainer.className = "btn-group";

        // 2. Create Edit Button (Pencil)
        let editSpan = document.createElement("span");
        editSpan.innerHTML = "\u270E"; 
        editSpan.className = "edit";
        spanContainer.appendChild(editSpan);

        // 3. Create Delete Button (Cross)
        let deleteSpan = document.createElement("span");
        deleteSpan.innerHTML = "\u00d7"; 
        deleteSpan.className = "delete";
        spanContainer.appendChild(deleteSpan);

        // 4. Append the WHOLE container to the LI
        li.appendChild(spanContainer);

        // --- NEW CODE END ---

        listcontainer.appendChild(li);
    }
    inputBox.value = '';
}

// listcontainer.addEventListener('click', function(event){
    
//     // 1. Check/Uncheck Task
//     if(event.target.tagName === "LI"){
//         event.target.classList.toggle("checked");
//     }
    
//     // 2. Delete Task
//     else if(event.target.tagName === "SPAN" && event.target.classList.contains("delete")){
//         // We must go up TWO levels: Span -> Div -> Li
//         event.target.parentElement.parentElement.remove();
//     }

//     // 3. Edit Task
//     // ... inside your existing event listener ...

//     // 3. EDIT Task (Inline)
//     else if(event.target.tagName === "SPAN" && event.target.classList.contains("edit")){
        
//         let li = event.target.parentElement.parentElement; // Get the LI
//         let firstChild = li.firstChild; // This is usually the text node

//         // Check: Are we already editing? (Is the first child an INPUT?)
//         if(firstChild.tagName === "INPUT"){
//             return; // Do nothing if already in edit mode
//         }

//         // 1. Get current text
//         let currentText = firstChild.textContent;

//         // 2. Create an Input Field
//         let inputField = document.createElement("input");
//         inputField.type = "text";
//         inputField.value = currentText;
//         inputField.className = "edit-input"; // We will style this in CSS

//         // 3. Swap: Replace text with input
//         li.insertBefore(inputField, firstChild);
//         li.removeChild(firstChild);
        
//         // 4. Focus the input so user can type immediately
//         inputField.focus();

//         // 5. Save on "Enter" Key
//         inputField.addEventListener("keydown", function(e){
//             if(e.key === "Enter"){
//                 // Create a text node with the new value
//                 let newText = document.createTextNode(inputField.value);
                
//                 // Swap back: Input -> Text
//                 li.insertBefore(newText, inputField);
//                 li.removeChild(inputField);
//             }
//         });

   
//    } });

listcontainer.addEventListener('click', function(event){
    const target = event.target; // Using a variable makes code cleaner
    
    // 1. Check/Uncheck Task (Clicking the List Item text)
    if(target.tagName === "LI"){
        target.classList.toggle("checked");
    }
    
    // 2. DELETE Task (Clicking the X)
    else if(target.tagName === "SPAN" && target.classList.contains("delete")){
        target.parentElement.parentElement.remove();
    }

    // 3. START EDITING (Clicking the Pencil)
    else if(target.tagName === "SPAN" && target.classList.contains("edit")){
        // A. Find the LI
        let li = target.parentElement.parentElement;
        let firstChild = li.firstChild; // The text node
        
        // B. Swap Text -> Input
        let currentText = firstChild.textContent;
        let inputField = document.createElement("input");
        inputField.type = "text";
        inputField.value = currentText;
        inputField.className = "edit-input";
        
        li.insertBefore(inputField, firstChild);
        li.removeChild(firstChild);
        inputField.focus();

        // C. Transform the Button (Pencil -> Save Icon)
        target.innerHTML = "\uD83D\uDCBE"; // Floppy Disk Icon
        target.classList.remove("edit");
        target.classList.add("save");
    }

    // 4. SAVE CHANGES (Clicking the Floppy Disk)
    else if(target.tagName === "SPAN" && target.classList.contains("save")){
        // A. Find the LI
        let li = target.parentElement.parentElement;
        let inputField = li.querySelector(".edit-input"); // Find the input box
        
        // B. Swap Input -> Text
        let newText = document.createTextNode(inputField.value);
        li.insertBefore(newText, inputField);
        li.removeChild(inputField);

        // C. Transform the Button (Save Icon -> Pencil)
        target.innerHTML = "\u270E"; // Back to Pencil
        target.classList.remove("save");
        target.classList.add("edit");
    }
});