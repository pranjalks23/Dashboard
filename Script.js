// Bar Chart
new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [{
      data: [10,15,8,18,12,20,16],
      borderRadius: 8
    }]
  },
  options: {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});

// Circle Chart
new Chart(document.getElementById("circleChart"), {
  type: "doughnut",
  data: {
    datasets: [{
      data: [75,25]
    }]
  },
  options: {
    plugins: { legend: { display: false } }
  }
});