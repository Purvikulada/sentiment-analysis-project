let chart; // global chart variable

async function analyzeSentiment() {
  let review = document.getElementById("review").value;

  let response = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ review: review })
  });

  let data = await response.json();
  let sentiment = data.sentiment;

  // Show result with emojis + images
  let resultText = "";
  let emojiSrc = "";

  if (sentiment === "positive") {
    resultText = "🌟 Positive Sentiment 🚀";
    emojiSrc = "assets/positive.png";
  } else if (sentiment === "negative") {
    resultText = "⚠️ Negative Sentiment 💥";
    emojiSrc = "assets/negative.png";
  } else {
    resultText = "🔮 Neutral Sentiment 🌌";
    emojiSrc = "assets/neutral.png";
  }

  document.getElementById("result").innerText = resultText;
  document.getElementById("emoji").src = emojiSrc;
  document.getElementById("emoji").style.display = "block";

  // Update Chart.js visualization
  updateChart(sentiment);
}

function updateChart(sentiment) {
  let counts = { positive: 0, negative: 0, neutral: 0 };

  if (localStorage.getItem("sentimentCounts")) {
    counts = JSON.parse(localStorage.getItem("sentimentCounts"));
  }

  counts[sentiment] += 1;
  localStorage.setItem("sentimentCounts", JSON.stringify(counts));

  let ctx = document.getElementById("sentimentChart").getContext("2d");

  if (chart) chart.destroy(); // destroy old chart before re-creating

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Positive 🌟", "Negative ⚠️", "Neutral 🔮"],
      datasets: [{
        data: [counts.positive, counts.negative, counts.neutral],
        backgroundColor: ["#00ff88", "#ff0044", "#6a00f5"],
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: "#fff", font: { size: 14 } }
        }
      }
    }
  });
}
