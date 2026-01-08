const connection = require("../config/db");
const getAllClientTestimonials = () => {
    return new Promise((resolve, reject) => {
        connection.query("select * from testimonials", (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

//insert testimonial
    const insertClientTestimonials = (data) => {
        return new Promise((resolve, reject) => {
            connection.query("insert into testimonials set ?", [data], (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
    }
    //update testimonial

    const updateClientTestimonials = (id, data) => {
        return new Promise((resolve, reject) => {
            connection.query("update testimonials set ? where id = ?", [data, id], (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
    }

    //delete testimonial

    const deleteClientTestimonials = (id) => {
        return new Promise((resolve, reject) => {
            connection.query("delete from testimonials where id = ?", [id], (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
    }

    //getsingle testimonial

    const getSingleClientTestimonials = (id) => {
        return new Promise((resolve, reject) => {
            connection.query("select * from testimonials where id = ?", [id], (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
    }

module.exports = {
    getAllClientTestimonials,
    insertClientTestimonials,
    updateClientTestimonials,
    deleteClientTestimonials,
    getSingleClientTestimonials
}