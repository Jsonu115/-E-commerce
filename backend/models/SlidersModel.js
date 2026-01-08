const connection = require("../config/db");

//select all sliders

const getAllSliders = () => {
    return new Promise((resolve, reject) => {
        connection.query("select * from sliders", (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

module.exports = {
    getAllSliders,
};