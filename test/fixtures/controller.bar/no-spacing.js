// Regression test for HOME-177 / chartjs issue:
// With categoryPercentage:1 and barPercentage:1 the bars are sized edge-to-edge,
// but adjacent bars used to share a fractional pixel column that the canvas
// anti-aliased into a faint, uneven seam between them (most visible at a
// non-integer devicePixelRatio). The fill inflation in BarElement.draw makes
// neighbours overlap so the bars render as one connected block with no gaps.
//
// Many tall bars at a non-integer devicePixelRatio put every internal edge on a
// fractional pixel column, and the alternating high-contrast colors make any
// seam (a sliver of the white canvas or an anti-aliased blend between two bars)
// cover enough pixels to fail this fixture without the fix (~1.4% of pixels).
module.exports = {
  config: {
    type: 'bar',
    data: {
      labels: [
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
        15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28
      ],
      datasets: [
        {
          data: [
            82, 95, 98, 89, 89, 98, 94, 82, 95, 98, 89, 89, 98, 94, 83,
            95, 97, 88, 90, 98, 94, 83, 95, 97, 88, 90, 98, 94, 83
          ],
          categoryPercentage: 1,
          barPercentage: 1,
          backgroundColor: [
            '#0066cc', '#cc3300', '#0066cc', '#cc3300', '#0066cc', '#cc3300',
            '#0066cc', '#cc3300', '#0066cc', '#cc3300', '#0066cc', '#cc3300',
            '#0066cc', '#cc3300', '#0066cc', '#cc3300', '#0066cc', '#cc3300',
            '#0066cc', '#cc3300', '#0066cc', '#cc3300', '#0066cc', '#cc3300',
            '#0066cc', '#cc3300', '#0066cc', '#cc3300', '#0066cc'
          ]
        }
      ]
    },
    options: {
      devicePixelRatio: 1.5,
      scales: {
        x: {display: false},
        y: {display: false, min: 0, max: 100}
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
