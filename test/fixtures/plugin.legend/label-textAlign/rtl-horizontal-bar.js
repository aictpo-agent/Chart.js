module.exports = {
  config: {
    type: 'bar',
    data: {
      labels: ['A', 'B'],
      datasets: [
        {
          label: 'first dataset',
          data: [1, 2]
        },
        {
          label: 'second one',
          data: [2, 1]
        }
      ]
    },
    options: {
      scales: {
        x: {display: false},
        y: {display: false}
      },
      plugins: {
        legend: {
          rtl: true,
          position: 'top'
        }
      }
    }
  },
  options: {
    spriteText: true,
    canvas: {
      width: 256,
      height: 256
    }
  }
};
