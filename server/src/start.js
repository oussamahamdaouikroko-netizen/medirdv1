// Production entry point: set production safeguards before importing the API.
process.env.NODE_ENV = 'production';
await import('./index.js');
