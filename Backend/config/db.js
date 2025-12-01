const mysql = require ('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'Laptop_Inventorydb'
});

db.connect((err) => {
    if(err){
        console.log("An error occured while connecting to MYSQL", err);
    }
    else{
        console.log("MYSQL connected successfully 👍");
    }
});

module.exports = db;










