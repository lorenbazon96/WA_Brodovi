import express from "express";
import boats from "../data/boats.js";

const router = express.Router();

router.get("/", (req, res) => {
  if (boats.length === 0) {
    return res.status(404).json({ error: "Nema podataka za prikazivanje" });
  }
  res.status(200).json(boats);
});

router.get("/:naziv", (req, res) => {
  const naziv_broda = req.params.naziv.toLowerCase();

  const brod = boats.find((i) => i.naziv.toLowerCase() === naziv_broda);

  if (!brod) {
    return res
      .status(404)
      .json({ error: "Nema broda pod tim nazivom za prikazivanje" });
  }

  res.status(200).json(brod);
});

router.post("/", (req, res) => {
  const body = req.body;

  if (
    !body.naziv ||
    !body.tip ||
    !body.duljina ||
    !body.cijenaPoDanu ||
    !body.motor_hp
  ) {
    return res.status(400).json({
      error: "Ključevi nisu točni",
      potrebni_kljucevi: "naziv, tip, duljina, cijenaPoDanu, motor_hp",
    });
  }

  console.log(typeof body.tip);

  if (
    typeof body.naziv != "string" ||
    typeof body.tip != "string" ||
    typeof body.duljina != "number" ||
    typeof body.cijenaPoDanu != "number" ||
    typeof body.motor_hp != "number"
  ) {
    return res.status(400).json({
      error:
        "Vrijednosti za naziv i tip moraju biti tipa string a ostale vrijednosti tipa broj",
    });
  }

  let lastId = boats.length ? boats.at(-1).id : 0;

  let ime_broda = boats.find((brod) => brod.naziv === req.body.naziv);
  console.log(ime_broda);
  if (ime_broda != undefined) {
    return res.status(400).json({
      error: `Brod s istim nazivom već postoji`,
      unos: `${body.naziv}`,
    });
  }

  const newBoat = {
    id: lastId + 1,
    naziv: body.naziv,
    tip: body.tip,
    duljina: body.duljina,
    cijenaPoDanu: body.cijenaPoDanu,
    motor_hp: body.motor_hp,
  };

  boats.push(newBoat);
  res.status(201).json(newBoat);
});

export default router;
