let goal = 0;
let remaining = 0;
let consumed = 0;

document.getElementById("Set").onclick = function() {
    goal = parseInt(document.getElementById("Goal").value) || 0;
    consumed = 0;
    remaining = goal;

    document.getElementById("Target").textContent = goal;
    document.getElementById("Remaining").textContent = remaining;
    document.getElementById("Consumed").textContent = consumed;
};

// + -

document.getElementById("Save").onclick = function()
{
    let eaten = parseInt(document.getElementById("Eaten").value) || 0;

    consumed += eaten;              
    remaining = goal - consumed; 

    document.getElementById("Remaining").textContent = remaining;
    document.getElementById("Consumed").textContent = consumed;
};