import axios from 'axios';

// The site's one HTTP client (stack.md). Used only inside React islands (the contact form posts to Web3Forms).
export const http = axios.create({
  baseURL: 'https://api.web3forms.com',
  headers: { Accept: 'application/json' },
  timeout: 15000,
});
