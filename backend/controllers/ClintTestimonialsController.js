// Client Testimonials Controller
const ClientTestimonials = require("../models/ClientTestimonials");

const getAllTestimonials = async (req, res) => {
    try {
        const testimonials = await ClientTestimonials.getAllClientTestimonials();
        return res.status(200).json({
            success: true,
            testimonials
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch testimonials"
        });
    }
};

// insert testimonial
   const insertClientTestimonials = async (req, res) => {
       try {
           const testimonial = await ClientTestimonials.insertClientTestimonials(req.body);
           return res.status(200).json({
               success: true,
               message: "Testimonial inserted successfully",
               data: {
                id: testimonial.insertId,
                ...req.body
               }
           });
       } catch (error) {
           console.error(error);
           return res.status(500).json({
               success: false,
               error: "Failed to insert testimonial"
           });
       }
   }

   //update testimonial

   const updateClientTestimonials = async (req, res) => {
    try {
        const testimonial = await ClientTestimonials.updateClientTestimonials(req.params.id, req.body);
        return res.status(200).json({
            success: true,
            message: "Testimonial updated successfully",
            data: {
             id: req.params.id,
             ...req.body
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to update testimonial"
        });
    }
}

//delete testimonial

const deleteClientTestimonials = async (req, res) => {
    try {
        await ClientTestimonials.deleteClientTestimonials(req.params.id);
        return res.status(200).json({
            success: true,
            message: "Testimonial deleted successfully"
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to delete testimonial"
        });
    }
}

//getsingle testimonial

const getSingleClientTestimonials = async (req, res) => {
    try {
        const testimonial = await ClientTestimonials.getSingleClientTestimonials(req.params.id);
        return res.status(200).json({
            success: true,
            message: "Testimonial fetched successfully",
            data: {
             id: req.params.id,
            testimonial
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch testimonial"
        });
    }
}

module.exports = {
    getAllTestimonials,
    insertClientTestimonials,
    updateClientTestimonials,
    deleteClientTestimonials,
    getSingleClientTestimonials
};