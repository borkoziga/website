document.getElementById("Calc").onclick = function()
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

    BMI = (weight / ((height/100) * (height/100))).toFixed(1);

    if (BMI < 16)
    {
        document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Severe Thinness`;
    }
    else if (BMI >= 16 && BMI <= 17)
    {
         document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Moderate Thinness`;
    }
    else if(BMI >= 17 && BMI <= 18.5)
    {
         document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Mid Thinness`;
    }
    else if (BMI >= 18.5 && BMI <= 25)
    {
         document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Normal`;
    }
    else if (BMI >= 25 && BMI <= 30)
    {
         document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Overweight`;
    }
    else if (BMI >= 30 && BMI <= 35)
    {
         document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Obese Class I`;
    }
    else if (BMI >= 35 && BMI <= 40)
    {
         document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Obese Class II`;
    }
    else
    {
         document.getElementById("bmi").textContent = `Your BMI is: ${BMI} kg/m²; Obese Class III`;
    }
    //console.log(age, gender, height, weight);

     drawGauge(BMI);
}    

document.getElementById("Reset").onclick = function()
{
     document.getElementById("Age").value = "";
     document.getElementById("Height").value = "";
     document.getElementById("Weight").value = "";
     document.getElementById("bmi").textContent = "";
     let ctx = document.getElementById("gaugeCanvas").getContext("2d");
     ctx.clearRect(0, 0, 500, 300);

}

function drawGauge(bmi) {
     let canvas = document.getElementById("gaugeCanvas");
     let ctx = canvas.getContext("2d");
     ctx.clearRect(0, 0, canvas.width, canvas.height);

     let cx = canvas.width / 2;
     let cy = canvas.height - 20;
     ctx.lineWidth = 80;
     let radius = (canvas.width / 2 )-  (ctx.lineWidth / 2);

     let minBMI = 13;
     let maxBMI = 50;
     let totalAngle = maxBMI - minBMI;

     let ranges = [

          { min: 13, max: 16, color: "darkred" },
          { min: 16, max: 17, color: "red" },
          { min: 17, max: 18.5, color: "orange" },
          { min: 18.5, max: 25, color: "green" },
          { min: 25, max: 30, color: "yellow" },
          { min: 30, max: 35, color: "orange" },
          { min: 35, max: 40, color: "red" },
          { min: 40, max: 50, color: "darkred" }
     ]
          ranges.forEach(range => {
          let startAngle = Math.PI + ((range.min - minBMI) / totalAngle) * Math.PI;
          let endAngle = Math.PI + ((range.max - minBMI) / totalAngle) * Math.PI;

          ctx.beginPath();
          ctx.arc(cx, cy, radius, startAngle, endAngle, false);
          ctx.strokeStyle = range.color;
          ctx.stroke();
          });

          let bmiClamped = Math.min(Math.max(bmi, minBMI), maxBMI);
          let angle = Math.PI + ((bmiClamped - minBMI) / totalAngle) * Math.PI;

              ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + (radius - 20) * Math.cos(angle), cy + (radius - 20) * Math.sin(angle));
          ctx.strokeStyle = "black";
          ctx.lineWidth = 6;
          ctx.stroke();
          
              ctx.beginPath();
          ctx.arc(cx, cy, 10, 0, 2 * Math.PI);
          ctx.fillStyle = "black";
          ctx.fill();
          
          ctx.font = "16px Arial";
          ctx.fillStyle = "black";
          ctx.textAlign = "center";
          ctx.fillText(`BMI: ${bmi}`, cx, cy - radius - 10); 

          ctx.beginPath();
          ctx.moveTo(cx - radius - 40, cy); 
          ctx.lineTo(cx + radius + 40, cy);
          ctx.strokeStyle = "#000";
          ctx.lineWidth = 5;
          ctx.stroke();

}       
