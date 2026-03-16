const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

router.post("/register", async(req,res)=>{
    const student = new Student(req.body);
    await student.save();
    res.json({message:"Registration successful"});
});

router.post("/login", async(req,res)=>{
    const student = await Student.findOne({
        email:req.body.email,
        password:req.body.password
    });

    if(student){
        res.json(student);
    }else{
        res.json({message:"Invalid email or password"});
    }
});

module.exports = router;