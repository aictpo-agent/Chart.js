module.exports = {
  description: 'https://github.com/chartjs/Chart.js/issues/11340 - multi-line labels in a vertical (right) legend must draw aligned with their hitboxes',
  config: {
    type: 'doughnut',
    data: {
      labels: [
        ['Red Test', 'Test line 2'],
        ['Blue test', 'Test line 2'],
        ['Yellow test', 'Test line 2'],
        ['Green test', 'Test line 2'],
        ['Purple test', 'Test line 2'],
        ['Orange test', 'Test line 2']
      ],
      datasets: [{
        data: [1, 2, 3, 4, 5, 6],
        backgroundColor: 'red',
        borderWidth: 0
      }]
    },
    options: {
      plugins: {
        legend: {
          position: 'right',
          align: 'center'
        }
      }
    },
    plugins: [{
      id: 'legend-hit-box',
      afterDraw(chart) {
        const ctx = chart.ctx;
        ctx.save();
        ctx.strokeStyle = 'green';
        ctx.lineWidth = 1;

        const legend = chart.legend;
        legend.legendHitBoxes.forEach(box => {
          ctx.strokeRect(box.left, box.top, box.width, box.height);
        });

        ctx.restore();
      }
    }]
  },
  options: {
    spriteText: true,
    canvas: {
      width: 512,
      height: 256
    }
  }
};
