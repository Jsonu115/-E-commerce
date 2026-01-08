const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const port = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World!");
});
// Testimonial Routes
const ClientTestimonialsRoutes = require("./routes/TestimonialsRoutes");
app.use("/api/testimonials", ClientTestimonialsRoutes);

// Sliders Routes
//const SlidersRoutes = require("./routes/SlidersRoutes");
//app.use("/api/sliders", SlidersRoutes);

//Mail Routes
const MailRoutes = require("./routes/MailRoute");
app.use("/api/mail", MailRoutes);

// Products Routes
const ProductsRoutes = require("./routes/ProductsRoutes");
app.use("/api/products", ProductsRoutes);

//User Routes
const UserRoutes = require("./routes/UserRoutes");  
app.use("/api/user", UserRoutes);

app.listen(port, () => {
    console.log(`Serve is running on port http://localhost:${port}`);
});


module.exports = app;