import express  from "express";
import { changedBookingStatus, checkAvailability, checkAvailabilityofCar, createBooking, getOwnerBooking, getUserBooking,cancelUserBooking } from "../controllers/bookingController.js";
import protect from "../middleware/auth.js";



const bookingRouter = express.Router();

bookingRouter.post('/check-availability',checkAvailabilityofCar);
bookingRouter.post('/create',protect ,createBooking);
bookingRouter.get('/user',protect ,getUserBooking);
bookingRouter.get('/owner',protect ,getOwnerBooking);
bookingRouter.post('/change-status',protect ,changedBookingStatus);
bookingRouter.post('/cancel', protect, cancelUserBooking);



export default bookingRouter;