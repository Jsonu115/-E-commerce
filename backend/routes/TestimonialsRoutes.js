const express = require("express");
const router = express.Router();
const ClientTestimonialscontroller = require("../controllers/ClintTestimonialsController");

router.get("/", ClientTestimonialscontroller.getAllTestimonials);
router.post("/", ClientTestimonialscontroller.insertClientTestimonials);
router.put("/:id", ClientTestimonialscontroller.updateClientTestimonials);
router.delete("/:id", ClientTestimonialscontroller.deleteClientTestimonials);
router.get("/:id", ClientTestimonialscontroller.getSingleClientTestimonials);
module.exports = router;