document.getElementById("Calc").onclick = function()
{
    let lift = parseFloat(document.getElementById("lift").value) || 0;
    let reps = parseInt(document.getElementById("reps").value) || 0;
    if (reps < 1 || reps == 1)
    {
        document.getElementById("result").innerText = "Reps must be at least 1";
        return;
    };

    if (reps > 30 || reps == 30)
    {
        document.getElementById("result").innerText = "Reps capped at 30 for accuracy";
        return;
    };

    let oneRepMax = lift * (1 + reps / 30);
    document.getElementById("result").innerText = `Estimated 1RM: ${oneRepMax.toFixed(2)} kg`;
}

document.getElementById("Reset").onclick = function()
{
    document.getElementById("lift").value = "";
    document.getElementById("reps").value = "";
    document.getElementById("result").innerText = "";
}