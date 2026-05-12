import React, { useEffect, useState } from "react";
import Title from "../../components/owner/Title";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageBooking = () => {
  const { currency, axios } = useAppContext();
  const [bookings, setBookings] = useState([]);

  // GET BOOKINGS (ORIGINAL BACKEND)
  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get("/api/bookings/owner");

      if (data.success) {
        setBookings(data.bookings || []);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // CHANGE STATUS (ORIGINAL BACKEND)
  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post("/api/bookings/change-status", {
        bookingId,
        status,
      });

      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">

      <Title
        title="Manage Bookings"
        subTitle="Track all customer bookings, approve or cancel requeste, and manage bookings statuses"
      />

      <div className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6">

        <table className="w-full border-collapse text-left text-sm text-gray-600">

          <thead className="text-gray-500">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Date Range</th>
              <th className="p-3 font-medium">Total</th>
              <th className="p-3 font-medium max-md:hidden">Payment</th>
              <th className="p-3 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id} className="border-t border-borderColor text-gray-500">

                {/* CAR (SAFE FOR BOTH POPULATED & NON-POPULATED) */}
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={booking.car?.image || "/placeholder-car.png"}
                    alt=""
                    className="h-12 w-12 aspect-square rounded-md object-cover"
                  />

                  <p className="font-medium max-md:hidden">
                    {booking.car?.brand || ""} {booking.car?.model || ""}
                  </p>
                </td>

                {/* DATE */}
                <td className="p-3 max-md:hidden">
                  {booking.pickupDate?.split("T")[0]} to{" "}
                  {booking.returnDate?.split("T")[0]}
                </td>

                {/* PRICE */}
                <td className="p-3">
                  {currency}{booking.price}
                </td>

                {/* PAYMENT (STATIC AS YOUR ORIGINAL) */}
                <td className="p-3 max-md:hidden">
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                    offline
                  </span>
                </td>

                {/* STATUS */}
                <td className="p-3">

                  {booking.status === "pending" ? (
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        changeBookingStatus(booking._id, e.target.value)
                      }
                      className="px-2 py-1.5 mt-1 text-gray-500 border border-borderColor rounded-md outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  ) : (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        booking.status === "confirmed"||booking.status === "completed"
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {booking.status}
                    </span>
                  )}

                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
};

export default ManageBooking;