const router = require("express").Router();
const ctrl = require("../controllers/report.controller");

router.get("/weekly", ctrl.getWeeklyReport);

module.exports = router;
