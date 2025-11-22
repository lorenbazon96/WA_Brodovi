import express from "express";
import rentals from "../data/rentals.js";
import boats from "../data/boats.js";
import { getRentalDays } from "../utils/dateUtils.js";

const router = express.Router();

router.post("/", (req, res) => {
  const body = req.body;

  const lastId = rentals.length ? rentals.at(-1).id : 0;
  const brod = boats.find((brod) => brod.id === body.boatId);
  if (!brod) {
    return res.status(404).json({ error: "Brod ne postoji" });
  }

  if (body.rentalEndDate <= body.rentalStartDate) {
    return res.status(400).json({
      error: "Datum početka mora biti raniji od datuma završetka najma",
    });
  }
  const days = getRentalDays(body.rentalStartDate, body.rentalEndDate);
  const totalPrice = brod.cijenaPoDanu * days;

  const newRental = {
    id: lastId + 1,
    boatId: body.boatId,
    customerName: body.customerName,
    rentalStartDate: body.rentalStartDate,
    rentalEndDate: body.rentalEndDate,
    totalPrice: totalPrice,
  };

  rentals.push(newRental);
  res.status(201).json(newRental);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const najam = rentals.find((r) => r.id === id);

  if (!najam) {
    return res.status(404).json({ error: "Najam nije pronađen" });
  }

  const rentalStartDate = req.body.rentalStartDate;
  const rentalEndDate = req.body.rentalEndDate;

  if (
    !rentalStartDate ||
    !rentalEndDate ||
    new Date(rentalEndDate) < new Date(rentalStartDate)
  ) {
    return res
      .status(400)
      .json({ error: "Završni datum mora biti nakon početnog!" });
  }

  najam.rentalStartDate = rentalStartDate;
  najam.rentalEndDate = rentalEndDate;

  res.status(201).json(najam);
});

export default router;
