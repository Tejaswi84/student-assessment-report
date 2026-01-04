async function loadReport() {

  const res = await fetch("scores.json");
  const data = await res.json();

  // student name
  document.getElementById("studentName").innerText =
    data.studentName;

  // overall score
  document.getElementById("overallScore").innerText =
    `${data.overall} / 9`;

  const skills = document.getElementById("skills");
  skills.innerHTML = "";

  for (let skill in data.scores) {

    const value = data.scores[skill];
    const percent = (value / 9) * 100;

    // choose bar color
    let color = "red";
    if (value >= 8) color = "green";
    else if (value >= 6) color = "yellow";

    skills.innerHTML += `
      <div class="skill">

        <div class="skill-title">
          <span>${skill[0].toUpperCase() + skill.slice(1)}</span>
          <span>${value} / 9</span>
        </div>

        <div class="bar">
          <div class="fill ${color}" style="width:${percent}%"></div>
        </div>

      </div>
    `;
  }

  generateFeedback(data.overall);
}

function generateFeedback(score) {

  let text = "";

  if (score >= 8)
    text = "Excellent performance with strong control and clear pronunciation.";
  else if (score >= 6)
    text = "Good performance with minor inaccuracies. Shows fluency and control.";
  else
    text = "Needs improvement. Work on consistency and accuracy.";

  document.getElementById("feedback").innerText = text;
}

loadReport();
