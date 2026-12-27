import express, { type NextFunction, type Request, type Response } from "express";
import birds from "./birds.ts";
import ceciEstUnTest from "./test-middleware.ts";

const router = express.Router();

router.use("/book", ceciEstUnTest);

router.get("/lapin", (req, res) => {
  res.json({ message: req.lapin });
});

router.put("/user", (req: Request, res: Response) => {
  res.send("Got a PUT request at /user");
});

router.delete("/user", (req: Request, res: Response) => {
  res.send("Got a DELETE request at /user");
});

const cb0 = function (req: Request, res: Response, next: NextFunction) {
  console.log("CB0");
  next();
};

const cb1 = function (req: Request, res: Response, next: NextFunction) {
  console.log("CB1");
  next();
};

const cb2 = function (req: Request, res: Response) {
  res.send("Hello from C!");
};

router.get("/example/c", [cb0, cb1, cb2]);

router
  .route("/book")
  .get((req: Request, res: Response) => {
    res.send("Get a random book");
  })
  .post((req: Request, res: Response) => {
    res.send("Add a book");
  })
  .put((req: Request, res: Response) => {
    res.send("Update the book");
  });

router.get("/plante", (req: Request, res: Response) => {
  throw new Error("Panne volontaire");
});
router.use("/birds", birds);

export default router;