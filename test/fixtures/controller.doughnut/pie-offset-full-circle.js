module.exports = {
  // https://aictpo.atlassian.net/browse/HOME-161
  // A single non-zero value makes the arc a full circle. With offset (e.g.
  // hoverOffset) applied, the border of the "initial" circle must not appear:
  // no radial seam and no border drawn on the non-offset circle.
  config: {
    type: 'pie',
    data: {
      labels: ['a', 'b', 'c', 'd'],
      datasets: [{
        data: [0, 0, 385, 0],
        backgroundColor: ['#ff0000', '#0000ff', '#00a000', '#ffcc00'],
        offset: 40
      }]
    },
    options: {
      layout: {
        padding: 60
      }
    }
  },
  options: {
    canvas: {
      width: 512,
      height: 512
    }
  }
};
