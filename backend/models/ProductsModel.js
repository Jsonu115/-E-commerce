const connection = require("./../config/db");
//json data

//getAll Product

const getAllProducts = () => {
    return new Promise((resolve, reject) => {
        connection.query("select * from products", (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

// insert product

const insertProducts = (data) => {
    return new Promise((resolve, reject) => {
        connection.query("insert into products set ?", [data], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

//select product by id

const getProductById = (id) => {
    return new Promise((resolve, reject) => {
        connection.query("select * from products where id = ?", [id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

// update product
const updateProduct = (data, id) => {
    return new Promise((resolve, reject) => {
        connection.query("update products set ? where id = ?", [data, id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

//delete product
const deleteProduct = (id) => {
    return new Promise((resolve, reject) => {
        connection.query("delete from products where id = ?", [id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

//by category
const getProductByCategory = (category_id) => {
    return new Promise((resolve, reject) => {
        connection.query("select * from products where category_id = ?", [category_id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

//by slug
const getProductBySlug = (slug) => {
    return new Promise((resolve, reject) => {
        connection.query("select * from products where slug = ?", [slug], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};


module.exports = {
    getAllProducts ,
    insertProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getProductByCategory,
    getProductBySlug
};