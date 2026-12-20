import express, { type Request, type Response, type NextFunction } from 'express';

const birds = express.Router();

// middleware that is specific to this router
const timeLog = (req: Request, res: Response, next: NextFunction) => {
  console.log('Time: ', Date.now());
  next();
};
birds.use(timeLog);

// define the home page route
birds.get('/', (req: Request, res: Response) => {
  res.send('Birds home page');
});
// define the about route
birds.get('/about', (req: Request, res: Response) => {
  res.send('About birds');
});

export default birds;