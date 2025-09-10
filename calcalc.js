function genderCheck()
{    
   let age = parseInt(document.getElementById("Age").value) || 0;
   let height= parseInt(document.getElementById("Height").value) || 0;
   let weight = parseInt(document.getElementById("Weight").value) || 0;
   

    let genderInput = document.querySelector('input[name="gender"]:checked');
    let gender = genderInput ? genderInput.value : null;

  if (!gender) {
        document.getElementById("gender").textContent = "Please select a gender.";
        return;
    }
    if (age <= 0 || height <= 0 || weight <= 0) {
        document.getElementById("gender").textContent = "Please enter valid positive numbers for age, height, and weight.";
        return;
    }
    

    let activityIn = document.getElementById('ActivityLevel');
    let ActivityLevel = activityIn.value;
    
    if (!ActivityLevel) {
        document.getElementById("ActivityLevel").textContent = "Please select an activity level.";
        return;
    }

    if (gender === "Male")
    {
        if (ActivityLevel === "sedentary")
        {
            result = (10 * weight + 6.25 * height - 5 * age + 5) * 1.2;
        }
        else if (ActivityLevel === "light")
        {
            result = (10 * weight + 6.25 * height - 5 * age + 5) * 1.375;
        }
        else if (ActivityLevel === "moderate")
        {
            result = (10 * weight + 6.25 * height - 5 * age + 5) * 1.55;
        }
        else if (ActivityLevel === "active")
        {
            result = (10 * weight + 6.25 * height - 5 * age + 5) * 1.725;
        }
        else if (ActivityLevel === "very_active")
        {
            result = (10 * weight + 6.25 * height - 5 * age + 5) * 1.9;
        }
    }

    else if (gender === "Female")
    {
        if (ActivityLevel === "sedentary")
        {
            result = (10 * weight + 6.25 * height - 5 * age - 161) * 1.2;
        }
        else if (ActivityLevel === "light")
        {
            result = (10 * weight + 6.25 * height - 5 * age - 161) * 1.375;
        }
        else if (ActivityLevel === "moderate")
        {
            result = (10 * weight + 6.25 * height - 5 * age - 161) * 1.55;
        }
        else if (ActivityLevel === "active")
        {
            result = (10 * weight + 6.25 * height - 5 * age - 161) * 1.725;
        }
        else if (ActivityLevel === "very_active")
        {
            result = (10 * weight + 6.25 * height - 5 * age - 161) * 1.9;
        }
    }

    document.getElementById("output").textContent = `Your daily calorie intake is: ${result.toFixed(2)} kcal.`;

}   

document.getElementById("Reset").onclick = function()
{
     document.getElementById("Age").value = "";
     document.getElementById("Height").value = "";
     document.getElementById("Weight").value = "";
     document.getElementById("ActivityLevel").value = "";
     document.getElementById("output").value = "";
}