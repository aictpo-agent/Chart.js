module.exports = {
  tolerance: 0.005,
  config: {
    type: 'pie',
    data: {
      labels: ['aaaa', 'bb', 'c'],
      datasets: [
        {
          data: [1, 2, 3]
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          position: 'right',
          rtl: true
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
