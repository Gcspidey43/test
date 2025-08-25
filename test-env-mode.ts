import express from 'express';

const app = express();
console.log('app.get("env"):', app.get("env"));
console.log('process.env.NODE_ENV:', process.env.NODE_ENV);