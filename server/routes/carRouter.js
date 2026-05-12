import express from "express";
import { searchCars } from "../controllers/bookingController.js"; // or carController if you move it later



const carRouter = express.Router();

/* ======================
   SEARCH CARS
====================== */
carRouter.get("/search", searchCars);

export default carRouter;