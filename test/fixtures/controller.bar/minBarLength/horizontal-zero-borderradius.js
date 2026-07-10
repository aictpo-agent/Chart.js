module.exports = {
  // Horizontal counterpart: the same minBarLength + borderRadius + borderSkipped
  // config with 0 values, on an indexAxis:'y' chart, must keep the extended
  // zero-value bars inside the chart so all corners stay rounded.
  config: {
    type: 'bar',
    data: {
      labels: [0, 1, 2, 3, 4],
      datasets: [
        {
          data: [0, 20, 0, 40, 0],
          backgroundColor: '#00ff00',
          minBarLength: 50,
          borderRadius: 100,
          borderSkipped: false
        }
      ]
    },
    options: {
      indexAxis: 'y',
      scales: {
        x: {display: false, beginAtZero: true},
        y: {display: false}
      }
    }
  },
  options: {
    canvas: {
      height: 256,
      width: 512
    }
  }
};
