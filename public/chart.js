let chart;

function updateChart(data) {
  const counts = { Hadir: 0, Izin: 0, Sakit: 0, Alfa: 0 };
  data.forEach(d => {
    if (counts[d.status] !== undefined) counts[d.status]++;
  });

  const ctx = document.getElementById("absenChart").getContext("2d");
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Hadir", "Izin", "Sakit", "Alfa"],
      datasets: [{
        data: [counts.Hadir, counts.Izin, counts.Sakit, counts.Alfa],
        backgroundColor: ["#4CAF50", "#FFC107", "#2196F3", "#F44336"],
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom" },
        title: {
          display: true,
          text: "Statistik Absensi"
        }
      },
      cutout: "60%"
    }
  });
}
