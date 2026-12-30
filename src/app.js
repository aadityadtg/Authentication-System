import express from 'express';
import morgan from 'morgan';
const app =express();

app.use(express.json()); // middleware
app.use(morgan("dev"));

export default app;