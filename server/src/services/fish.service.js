const axios = require('axios');
const config = require('../config/env');

/**
 * Fallback puzzles in case Dr. Marc Conrad's Fish Game API server experiences downtime or network issues.
 * Each entry conforms to the schema returned by the live Fish Game API:
 * - question: image URL
 * - fish: integer digit 0-9 (the puzzle solution)
 * - chest: supplementary count metadata
 */
const FALLBACK_FISH_PUZZLES = [
  {
    question: 'https://www.sanfoh.com/uob/fish/data/ch_d8e13b_233041_007x001.png',
    fish: 1,
    chest: 7,
  },
  {
    question: 'https://www.sanfoh.com/uob/fish/data/ch_d9f39e_233034_006x004.png',
    fish: 4,
    chest: 6,
  },
  {
    question: 'https://www.sanfoh.com/uob/fish/data/ch_da9838_233030_008x000.png',
    fish: 0,
    chest: 8,
  },
  {
    question: 'https://www.sanfoh.com/uob/fish/data/ch_e23a50_233068_004x008.png',
    fish: 8,
    chest: 4,
  },
  {
    question: 'https://www.sanfoh.com/uob/fish/data/ch_e2aafe_233065_005x005.png',
    fish: 5,
    chest: 5,
  },
];

class FishService {
  constructor(baseUrl = config.fishApiUrl) {
    this.baseUrl = baseUrl;
    this.timeoutMs = 6000;
    this.maxRetries = 2;
  }

  /**
   * Fetches a new puzzle from the external Fish Game API.
   * Demonstrates interoperability with external HTTP/JSON web services,
   * coupled with resilient error-handling and fallback logic.
   * 
   * @returns {Promise<{ imageUrl: string, solution: number, chest: number, source: string }>}
   */
  async fetchPuzzle() {
    let lastError = null;

    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        const response = await axios.get(this.baseUrl, {
          params: { out: 'json' },
          timeout: this.timeoutMs,
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'FishHunter-GameServer/1.0',
          },
        });

        const data = response.data;

        // In Fish API, the solution is in data.fish (or data.solution if alias provided)
        const rawSolution = typeof data?.fish !== 'undefined' ? data.fish : data?.solution;

        if (data && data.question && typeof rawSolution !== 'undefined') {
          const solutionNum = parseInt(rawSolution, 10);
          if (!isNaN(solutionNum) && solutionNum >= 0 && solutionNum <= 9) {
            return {
              imageUrl: data.question,
              solution: solutionNum,
              chest: typeof data.chest === 'number' ? data.chest : 0,
              source: 'live-fish-api',
            };
          }
        }

        throw new Error('Fish Game API returned malformed or unexpected data structure');
      } catch (err) {
        lastError = err;
        console.warn(`[FishService] Attempt ${attempt} failed: ${err.message}`);
        if (attempt < this.maxRetries) {
          // Exponential backoff delay
          await new Promise((res) => setTimeout(res, attempt * 500));
        }
      }
    }

    // Interoperability Fallback Strategy:
    // If external service is down, select a validated fallback puzzle to prevent game interruption
    console.error(`[FishService] Fish Game API unreachable after ${this.maxRetries} attempts. Engaging fallback adapter.`);
    const randomIndex = Math.floor(Math.random() * FALLBACK_FISH_PUZZLES.length);
    const fallback = FALLBACK_FISH_PUZZLES[randomIndex];

    return {
      imageUrl: fallback.question,
      solution: fallback.fish,
      chest: fallback.chest,
      source: 'fallback-cache',
      warning: `Fish Game API temporarily unavailable (${lastError ? lastError.message : 'timeout'}). Using fallback puzzle.`,
    };
  }
}

// Export singleton instance
module.exports = new FishService();
