import config from '../config.js';
import quotes from '../data/quotes.js';
import MathUtils from '../utils/MathUtils.js';
import Quote from './Quote.js';

class RandomQuote {
  static getRandomQuote() {
    const randomIndex = MathUtils.generateRandomInt(quotes.length);
    const { id, text, author } = quotes[randomIndex];
    return new Quote(id, text, author);
  }

  static async getRandomQuoteViaPublicAPI() {
    const url = `${config.PUBLIC_API_URL}/api/quotes/random`;
    try {
      const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      const { id, quote, author } = data;
      if (id && quote && author) {
        return new Quote(id, quote, author);
      }
    } catch (error) {
      console.error(error);
    }
  }
  // static getRandomQuoteViaAPI() {
  //   const url = 'https://quoteslate.vercel.app/api/quotes/random';
  //   return fetch(url, { headers: { 'Content-Type': 'application/json' } })
  //     .then((response) => response.json())
  //     .then((data) => {
  //       const { id, quote, author } = data;
  //       return new Quote(id, quote, author);
  //     })
  //     .catch((error) => console.error(error));
  // }

  static async getRandomQuoteViaOwnAPI() {
    const url = `${config.API_URL}/quotes/random-single`;
    try {
      const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      const { id, text, author } = data;
      if (id && text && author) {
        return new Quote(id, text, author);
      }
    } catch (error) {
      console.error(error);
    }
  }
}

export default RandomQuote;
