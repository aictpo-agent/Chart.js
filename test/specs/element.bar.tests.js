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

	it('should default borderRadius to 0', function() {
		expect(Chart.elements.BarElement.defaults.borderRadius).toBe(0);
	});

	it('should draw square corners when borderRadius is 0', function() {
		var mockContext = window.createMockContext();
		var bar = new Chart.elements.BarElement({
			options: {
				backgroundColor: '#000',
				borderRadius: 0
			},
			base: 0,
			width: 10,
			height: 15,
			x: 10,
			y: 15
		});

		bar.draw(mockContext);

		var calls = mockContext.getCalls();
		expect(calls.filter(function(c) {
			return c.name === 'arc';
		}).length).toBe(0);
		expect(calls.some(function(c) {
			return c.name === 'rect';
		})).toBe(true);
	});

	it('should draw rounded corners when borderRadius is set', function() {
		var mockContext = window.createMockContext();
		var bar = new Chart.elements.BarElement({
			options: {
				backgroundColor: '#000',
				borderSkipped: false,
				borderRadius: 5
			},
			base: 0,
			width: 10,
			height: 15,
			x: 10,
			y: 15
		});

		bar.draw(mockContext);

		var arcs = mockContext.getCalls().filter(function(c) {
			return c.name === 'arc';
		});
		// Four rounded corners are drawn as arcs.
		expect(arcs.length).toBe(4);
		// Radius is clamped to half of the smallest side (min(10, 15) / 2 = 5).
		arcs.forEach(function(c) {
			expect(c.args[2]).toBeCloseTo(5, 6);
		});
	});
});
