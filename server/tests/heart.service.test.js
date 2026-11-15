const heartService = require('../src/services/heart.service');

describe('HeartService - External Heart API Adapter', () => {
  it('should fetch a valid puzzle with image URL and integer solution between 0 and 9', async () => {
    const puzzle = await heartService.fetchPuzzle();

    expect(puzzle).toBeDefined();
    expect(typeof puzzle.imageUrl).toBe('string');
    expect(puzzle.imageUrl.startsWith('http')).toBe(true);
    expect(typeof puzzle.solution).toBe('number');
    expect(puzzle.solution).toBeGreaterThanOrEqual(0);
    expect(puzzle.solution).toBeLessThanOrEqual(9);
    expect(['live-heart-api', 'fallback-cache']).toContain(puzzle.source);
  }, 15000);

  it('should gracefully handle network failure and engage the fallback cache', async () => {
    const HeartServiceClass = heartService.constructor;
    const brokenAdapter = new HeartServiceClass('https://invalid-nonexistent-domain-404.com/api.php');

    const fallbackPuzzle = await brokenAdapter.fetchPuzzle();

    expect(fallbackPuzzle).toBeDefined();
    expect(fallbackPuzzle.source).toBe('fallback-cache');
    expect(fallbackPuzzle.solution).toBeGreaterThanOrEqual(0);
    expect(fallbackPuzzle.solution).toBeLessThanOrEqual(9);
  }, 20000);
});
