module.exports = {
  // A 0 value on a beginAtZero axis is extended to minBarLength and centered on
  // the baseline. When the baseline sits at the chart edge (x-axis hidden), the
  // bar must stay inside the chart so borderRadius rounds all four corners
  // instead of the bottom being clipped flat.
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
      scales: {
        x: {display: false},
        y: {display: false, beginAtZero: true}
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
