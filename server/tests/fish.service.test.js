const fishService = require('../src/services/fish.service');

describe('FishService - External Fish Game API Adapter', () => {
  it('should fetch a valid puzzle with image URL and integer solution between 0 and 9', async () => {
    const puzzle = await fishService.fetchPuzzle();

    expect(puzzle).toBeDefined();
    expect(typeof puzzle.imageUrl).toBe('string');
    expect(puzzle.imageUrl.startsWith('http')).toBe(true);
    expect(typeof puzzle.solution).toBe('number');
    expect(puzzle.solution).toBeGreaterThanOrEqual(0);
    expect(puzzle.solution).toBeLessThanOrEqual(9);
    expect(['live-fish-api', 'fallback-cache']).toContain(puzzle.source);
  }, 15000);

  it('should gracefully handle network failure and engage the fallback cache', async () => {
    const FishServiceClass = fishService.constructor;
    const brokenAdapter = new FishServiceClass('https://invalid-fish-server-404.com/api.php');

    const fallbackPuzzle = await brokenAdapter.fetchPuzzle();

    expect(fallbackPuzzle).toBeDefined();
    expect(fallbackPuzzle.source).toBe('fallback-cache');
    expect(fallbackPuzzle.solution).toBeGreaterThanOrEqual(0);
    expect(fallbackPuzzle.solution).toBeLessThanOrEqual(9);
  }, 20000);
});
