function appendToDisplay(value){                                 // This function is used to add the value(Number / Symbol) when that button clicked value.
    document.getElementById("display").value += value;            // It append the value to current value.    
}

function clearDisplay(){                                         // This function is used to clear the full information you entered.
    document.getElementById("display").value = '';               // It remove full text.
}

function deletelast(){                                                // This function used for pointing Last Element
    let current = document.getElementById("display").value;              // It stores the Lastly Entered element.
    document.getElementById("display").value = current.slice(0,-1);       // It delete the Lastly Entered Number only.
}

function calculateResult(){                                              // When you = symbol , then it will perform the operation you entered.
    try{
        let result = eval(document.getElementById("display").value);     // eval() function is used to evaluate the expression.(Eg..2+3-->5)
        document.getElementById("display").value = result;                // It will display the result on the Display Box.
    }
    catch(error){
        alert("Invalid Expression");                                    // If the expression is incorrect, then It will alert as "Invalid Expression"
    }
}