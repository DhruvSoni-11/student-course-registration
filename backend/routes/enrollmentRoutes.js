const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");

router.post("/", async(req,res)=>{
    const enrollment = new Enrollment(req.body);
    await enrollment.save();
    res.json({message:"Course enrolled"});
});

router.get("/", async(req,res)=>{
    const data = await Enrollment.find()
    .populate("studentId")
    .populate("courseId");

    res.json(data);
});

module.exports = router;