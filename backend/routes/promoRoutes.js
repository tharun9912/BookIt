// routes/promoRoutes.js
import express from "express";
const promoRouter = express.Router();

promoRouter.post("/validate", (req, res) => {
  const { code } = req.body;

  const validPromos = {
    FLAT100: 100,
    SAVE10: 10,
    DEAL50: 50,
    EARN15:15,
    FREE05:5,
  };

  if (validPromos[code]) {
    return res.json({ valid: true, discount: validPromos[code] });
  } else {
    return res.json({ valid: false });
  }
});

export default promoRouter;
