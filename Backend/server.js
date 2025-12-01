const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./config/db');
const port = '5000';

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/get-Linventory", (req, res) => {
    const sql = "select * from laptop";
    db.query(sql, (err, result) => {
        if(err){
            return res.status(500).json({message: "An error occured while getting a L_inventory", success:false});
        }
        else{
            return res.status(201).json({message: "L_inventory fetched successfully", success: true, result});
        }
    })
})


app.post("/create-Linventory", (req,res) => {
    const{L_name, L_serialno, L_peripherals} = req.body;
    const sql = "insert into laptop(L_name, L_serialno, L_peripherals) values (?, ?, ?)";
    db.query(sql, [L_name, L_serialno, L_peripherals], (err, result) => {
        if(err){
            return res.status(500).json({message: "An error occured while inserting in a L_inventory", success:false});
        }
        else{
            return res.status(201).json({message: "L_inventory fetched successfully", success: true});
        }
    })
})

app.put("/update-Linventory/:id", (req, res) => {
    const {id} = req.params;
    const {L_name, L_serialno, L_peripherals} = req.body;
    const sql = "update laptop set L_name = ?, L_serialno = ?, L_peripherals = ? where L_id = ?";
    db.query(sql, [L_name, L_serialno, L_peripherals, id], (err, result) => {
        if(err){
            return res.status(500).json({message: "An error occured while updating in a L_inventory", success:false});
        }
        else{
            return res.status(201).json({message: "L_inventory updated successfully", success: true, result});
        }
    })
})

app.delete("/delete-Linventory/:id", (req, res) => {
    const{id} = req.params;
    const sql = "delete from laptop where L_id = ?"
   db.query(sql, [id], (err, result) => {
    if(err){
            return res.status(500).json({message: "An error occured while deleting in a L_inventory", success:false});
        }
        else{
            return res.status(201).json({message: "L_inventory deleted successfully", success: true, result});
        }
   })
})


app.listen(port, (err) => {
    if(err){
        console.log("❌ An error occured while connecting to the server");
    }
    else{
        console.log("🚀 Server connected successfully and running on port: " + port);
    }
})