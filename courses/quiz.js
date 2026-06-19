// QUIZ BANK
const quizBank = {
  1: [
    {
      q: "HTML stands for?",
      options: [
        "High Text Markup Language",
        "Hyper Text Making Language",
        "Hyper Text Markup Language"
      ],
      answer: 2
    },
    {
      q: "Which tag is used for heading?",
      options: ["&lt;p&gt;", "&lt;h1&gt;", "&lt;title&gt;"],
      answer: 1
    },
    {
      q: "Which tag is used for paragraph?",
      options: ["&lt;para&gt;", "&lt;paragraph&gt;", "&lt;p&gt;"],
      answer: 2
    },
    {
      q: "Which attribute is used for inline CSS?",
      options: ["style", "class", "css"],
      answer: 0
    },
    {
      q: "Which attribute is used for inline CSS?",
      options: ["style", "class", "css"],
      answer: 0
    }
  ],
  2: [
    {
      q: "SQL stands for?",
      options: [
        "Structured Query Language",
        "Stylish Question Language",
        "Standard Query Line"
      ],
      answer: 0
    }
  ]
};


// -------------------- LOAD QUESTIONS --------------------
const params = new URLSearchParams(location.search);
const id = Number(params.get("id") || 0);

const questions = quizBank[id];
document.getElementById("quizTitle").textContent = "Course Quiz — Course " + id;

let quizArea = document.getElementById("quizArea");
let html = "";

questions.forEach((q, index) => {
  // RANDOMIZE OPTIONS
  const opt = [...q.options].map((o,i)=>({o,i})).sort(()=>Math.random() - 0.5);

  html += `
    <div style="margin-bottom:25px">
      <h3>${index + 1}. ${q.q}</h3>
      ${opt.map(x => `
        <label style="display:block;margin-bottom:8px">
          <input type="radio" name="q${index}" value="${x.i}"/> ${x.o}
        </label>
      `).join("")}
    </div>
  `;
});

quizArea.innerHTML = html;


// -------------------- SUBMIT QUIZ --------------------
document.getElementById("submitBtn").onclick = () => {
  let score = 0;

  questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && Number(selected.value) === q.answer) score++;
  });

  alert(`Your Score: ${score} / ${questions.length}`);
};
