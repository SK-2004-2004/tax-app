const express= require('express');
const cors=require('cors');
const mysql=require('mysql2');
const bodyParser=require('body-parser');
const db=mysql.createConnection({
    user:"root",
    password:"suriya@2004",
    host:"localhost",
    database:"tax"
});
db.connect((err)=>{
    if(err){
        console.log("Error");
    }
    else{
        console.log("Connected....!")
    }
});
const app=express();
app.use(cors());
app.use(bodyParser.json());
app.post("/tax", (req, res) => {

    const {Product_Name,Price,GST,IGST,CGST,Tax_Amount,Total,seller_State,Buyer_State } = req.body;
    if (
        Product_Name === undefined ||
        Price === undefined ||
        GST === undefined ||
        IGST === undefined ||
        CGST === undefined ||
        Tax_Amount === undefined ||
        Total === undefined ||
        seller_State === undefined ||
        Buyer_State === undefined
    ) {
        return res.status(400).json({ message: "All fields required" });
    }

    const pdtsql = `INSERT INTO gst_info(Product_Name, Price, GST, IGST, CGST, Tax_Amount, Total)VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.query(
        pdtsql,
        [Product_Name, Price, GST, IGST, CGST, Tax_Amount, Total],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: "GST insert error" });
            }

            const stsql = `INSERT INTO location (seller_State, Buyer_State)VALUES (?, ?)`;
            db.query(
                stsql,
                [seller_State, Buyer_State],
                (err2) => {
                    if (err2) {
                        console.error(err2);
                        return res.status(500).json({ message: "Location insert error" });
                    }
            res.status(201).json({
                        message: "GST & Location inserted successfully"
                    });
                }
            );
        }
    );
});
app.get("/taxes", (req, res) => {
    const gstSql = "SELECT * FROM gst_info";
    const locSql = "SELECT * FROM location";
    db.query(gstSql, (err, gstResult) => {
        if (err) {
            return res.status(500).json({ message: "GST table error" });
        }
    db.query(locSql, (err2, locResult) => {
            if (err2) {
                return res.status(500).json({ message: "Location table error" });
            }
            res.json({
                message: "Success",
                gst_info: gstResult,
                location: locResult
            });
        });
    });
});
app.listen(3007,()=>{
    console.log("success!");
});
    