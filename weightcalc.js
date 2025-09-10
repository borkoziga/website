document.getElementById("Calc").onclick = function()
{
    let height= parseFloat(document.getElementById("Height").value) || 0;
    let weight = parseInt(document.getElementById("Weight").value) || 0;
    let newHeight = parseFloat(document.getElementById("newHeight").value) || 0;
    
    if (height <= 0 || weight <= 0 || newHeight <= 0) {
        document.getElementById("calcWeight").textContent = "Please enter valid positive numbers for height and weight.";
        return;
    }
    
    let result = weight * Math.pow(newHeight / height, 3);

    console.log(result);

    document.getElementById("calcWeight").textContent = `Your weight should be approximately: ${result.toFixed(2)} kg.`;
}

    document.getElementById("Reset").onclick = function() {
    document.getElementById("Height").value = "";
    document.getElementById("Weight").value = "";
    document.getElementById("newHeight").value = "";
    document.getElementById("calcWeight").textContent = "";
}