module.exports = {
  // https://aictpo.atlassian.net/browse/HOME-90
  // A 0-value bar with minBarLength + borderRadius + borderSkipped:false on a
  // single-sign axis must render fully inside the chart area with all four
  // corners rounded (a pill), instead of having its rounded bottom clipped flat.
  config: {
    type: 'bar',
    data: {
      labels: [0, 1, 2, 3, 4],
      datasets: [
        {
          data: [0, 0, 10, 0, 20],
          backgroundColor: '#00ff00',
          minBarLength: 50,
          borderRadius: 100,
          borderSkipped: false
        }
      ]
    },
    options: {
      layout: {autoPadding: false},
      scales: {
        x: {display: false},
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
