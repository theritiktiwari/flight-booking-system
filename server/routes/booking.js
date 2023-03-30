const express = require("express");
const router = express.Router();

const Booking = require('../model/bookings');
const fetchUser = require("../middleware/fetchUser");

// ROUTE 1 - Create a booking with endpoint (POST : '/booking').
router.post("/", async (req, res) => {
    try {
        if (req.user.role)
            return res.status(401).json({
                type: "error",
                message: "You are not authorized to perform this action."
            });

        let booking = new Booking({
            user_id: req.body.user_id,
            name: req.body.name,
            email: req.body.email,
            flight_id: req.body.flight_id,
            flight_number: req.body.flight_number,
            company: req.body.company,
            price: req.body.price,
            distance: req.body.distance,
            flight_time: req.body.flight_time,
            arrival_ap: req.body.arrival_ap,
            departure_ap: req.body.departure_ap,
            orderId: req.body.ordID,
        });
        await booking.save();

        return res.status(200).json({
            type: "success",
            message: "Flight booked successfully.",
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            type: "error",
            message: "Something went wrong.",
        });
    }
});

// ROUTE 2 - Get all booking details with endpoint (POST : '/booking/all')
router.post('/all', fetchUser, async (req, res) => {
    try {
        let data;
        if (req.user.role === "admin") {
            data = await Booking.find();
        } else {
            data = await Booking.find({
                user_id: req.user.id
            });
        }

        if (data.length === 0)
            return res.status(200).json({
                type: "success",
                message: "Data Not found.",
                data: []
            });

        return res.status(200).json({
            type: "success",
            message: "Details fetched successfully.",
            data: data
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            type: "error",
            message: "Something went wrong."
        });
    }
});

// ROUTE 3 - Get the booking details from ID with endpoint (POST : '/booking/:id')
router.post('/:id', fetchUser, async (req, res) => {
    try {
        let data;
        if (req.user.role !== "admin")
            data = await Booking.findById(req.params.id);
        else
            data = await Booking.find({
                user_id: req.user.id,
                _id: req.params.id
            });

        if (!data)
            return res.status(404).json({
                type: "error",
                message: "Data not found."
            });

        return res.status(200).json({
            type: "success",
            message: "Details fetched successfully.",
            data: data
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            type: "error",
            message: "Something went wrong."
        });
    }
});

// ROUTE 4 - Update the booking status with endpoint (PUT : '/booking/:id')
router.put('/:id', fetchUser, async (req, res) => {
    try {
        const existingData = await Booking.find({ _id: req.params.id, user_id: req.user.id });
        if (!existingData)
            return res.status(404).json({
                type: "error",
                message: "Data not found."
            });

        let data = await Booking.findByIdAndUpdate(req.params.id, {
            add_on: req.body.add_on,
        }, { new: true });

        if (!data)
            return res.status(404).json({
                type: "error",
                message: "Booking did not updated."
            });

        res.status(200).json({
            type: "success",
            message: "Booking updated successfully."
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            type: "error",
            message: "Something went wrong."
        });
    }
});

// ROUTE 5 - Delete the booking details with endpoint (DELETE : '/booking/:id')
router.delete('/:id', fetchUser, async (req, res) => {
    try {
        if (req.user.role !== "admin")
            return res.status(401).json({
                type: "error",
                message: "You are not authorized to perform this action."
            });

        let data = await Booking.findByIdAndDelete(req.params.id);
        if (!data)
            return res.status(404).json({
                type: "error",
                message: "Booking not found."
            });

        return res.status(200).json({
            type: "success",
            message: "Booking deleted successfully."
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            type: "error",
            message: "Something went wrong."
        });
    }
});

module.exports = router;