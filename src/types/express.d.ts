declare global {
  namespace Express {
    interface Request {
      lapin?: string;
    }
  }
}

export {};