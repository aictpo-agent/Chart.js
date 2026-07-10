// Test the bar element

describe('Bar element tests', function() {
  it('Should correctly identify as in range', function() {
    var bar = new Chart.elements.BarElement({
      base: 0,
      width: 4,
      x: 10,
      y: 15
    });

    expect(bar.inRange(10, 15)).toBe(true);
    expect(bar.inRange(10, 10)).toBe(true);
    expect(bar.inRange(10, 16)).toBe(false);
    expect(bar.inRange(5, 5)).toBe(false);

    // Test when the y is below the base (negative bar)
    var negativeBar = new Chart.elements.BarElement({
      base: 0,
      width: 4,
      x: 10,
      y: -15
    });

    expect(negativeBar.inRange(10, -16)).toBe(false);
    expect(negativeBar.inRange(10, 1)).toBe(false);
    expect(negativeBar.inRange(10, -5)).toBe(true);
  });

  it('should get the correct tooltip position', function() {
    var bar = new Chart.elements.BarElement({
      base: 0,
      width: 4,
      x: 10,
      y: 15
    });

    expect(bar.tooltipPosition()).toEqual({
      x: 10,
      y: 15,
    });

    // Test when the y is below the base (negative bar)
    var negativeBar = new Chart.elements.BarElement({
      base: -10,
      width: 4,
      x: 10,
      y: -15
    });

    expect(negativeBar.tooltipPosition()).toEqual({
      x: 10,
      y: -15,
    });
  });

  it('should get the center', function() {
    var bar = new Chart.elements.BarElement({
      base: 0,
      width: 4,
      x: 10,
      y: 15
    });

    expect(bar.getCenterPoint()).toEqual({x: 10, y: 7.5});
  });

  describe('inflateAmount', function() {
    function createBar(inflateAmount) {
      return new Chart.elements.BarElement({
        base: 100,
        width: 10,
        height: 100,
        x: 15,
        y: 0,
        horizontal: false,
        enableBorderRadius: true,
        inflateAmount: inflateAmount,
        options: {
          borderWidth: 0,
          borderRadius: 0,
          borderSkipped: false,
          borderColor: '#000',
          backgroundColor: '#f00'
        }
      });
    }

    // Capture the rectangle path that `draw` submits to the canvas so we can
    // assert the drawn bounds without relying on private helpers.
    function drawnRect(bar) {
      var last = null;
      var ctx = {
        save: function() {},
        restore: function() {},
        beginPath: function() {},
        clip: function() {},
        fill: function() {},
        rect: function(x, y, w, h) {
          last = {x: x, y: y, w: w, h: h};
        }
      };
      bar.draw(ctx);
      return last;
    }

    it('should inflate the drawn rectangle outward on each side', function() {
      // base bar spans x:[10, 20], y:[0, 100]
      expect(drawnRect(createBar(0.5))).toEqual({x: 9.5, y: -0.5, w: 11, h: 101});
    });

    it('should not inflate when the amount is 0 or unset', function() {
      expect(drawnRect(createBar(0))).toEqual({x: 10, y: 0, w: 10, h: 100});
      expect(drawnRect(createBar(undefined))).toEqual({x: 10, y: 0, w: 10, h: 100});
    });
  });
});
