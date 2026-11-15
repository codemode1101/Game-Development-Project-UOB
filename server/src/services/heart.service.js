const axios = require('axios');
const config = require('../config/env');

/**
 * Fallback puzzles in case Marc Conrad's Heart API server experiences downtime or network issues.
 * Each entry conforms to the schema returned by the live Heart API:
 * - question: image URL
 * - solution: integer digit 0-9
 * - carrots: supplementary count metadata
 */
const FALLBACK_PUZZLES = [
  {
    question: 'https://www.sanfoh.com/uob/heart/data/heart_7449a5_232749_002_009.png',
    solution: 9,
    carrots: 2,
  },
  {
    question: 'https://www.sanfoh.com/uob/heart/data/heart_7449a5_232749_003_004.png',
    solution: 4,
    carrots: 3,
  },
  {
    question: 'https://www.sanfoh.com/uob/heart/data/heart_7449a5_232749_001_007.png',
    solution: 7,
    carrots: 1,
  },
  {
    question: 'https://www.sanfoh.com/uob/heart/data/heart_7449a5_232749_004_002.png',
    solution: 2,
    carrots: 4,
  },
  {
    question: 'https://www.sanfoh.com/uob/heart/data/heart_7449a5_232749_002_005.png',
    solution: 5,
    carrots: 2,
  },
];

class HeartService {
  constructor(baseUrl = config.heartApiUrl) {
    this.baseUrl = baseUrl;
    this.timeoutMs = 6000;
    this.maxRetries = 2;
  }

  /**
   * Fetches a new puzzle from the external Heart API.
   * Demonstrates interoperability with external HTTP/JSON services,
   * coupled with resilient error-handling and fallback logic.
   * 
   * @returns {Promise<{ imageUrl: string, solution: number, carrots: number, source: string }>}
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
            'User-Agent': 'HeartHunter-GameServer/1.0',
          },
        });

        const data = response.data;

        // Validate API response schema
        if (data && data.question && typeof data.solution !== 'undefined') {
          const solutionNum = parseInt(data.solution, 10);
          if (!isNaN(solutionNum) && solutionNum >= 0 && solutionNum <= 9) {
            return {
              imageUrl: data.question,
              solution: solutionNum,
              carrots: typeof data.carrots === 'number' ? data.carrots : 0,
              source: 'live-heart-api',
            };
          }
        }

        throw new Error('Heart API returned malformed or unexpected data structure');
      } catch (err) {
        lastError = err;
        console.warn(`[HeartService] Attempt ${attempt} failed: ${err.message}`);
        if (attempt < this.maxRetries) {
          // Exponential backoff delay
          await new Promise((res) => setTimeout(res, attempt * 500));
        }
      }
    }

    // Interoperability Fallback Strategy:
    // If external service is down, select a validated fallback puzzle to prevent game interruption
    console.error(`[HeartService] Heart API unreachable after ${this.maxRetries} attempts. Engaging fallback adapter.`);
    const randomIndex = Math.floor(Math.random() * FALLBACK_PUZZLES.length);
    const fallback = FALLBACK_PUZZLES[randomIndex];

    return {
      imageUrl: fallback.question,
      solution: fallback.solution,
      carrots: fallback.carrots,
      source: 'fallback-cache',
      warning: `Heart API temporarily unavailable (${lastError ? lastError.message : 'timeout'}). Using fallback puzzle.`,
    };
  }
}

// Export singleton instance
module.exports = new HeartService();
