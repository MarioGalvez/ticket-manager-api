const router = require("express").Router();

router.use("/suppliers", require("./supplier.routes"));
router.use("/lands", require("./land.routes"));
router.use("/products", require("./product.routes"));
router.use("/tickets", require("./ticket.routes"));
router.use("/reports", require("./report.routes"));

module.exports = router;
