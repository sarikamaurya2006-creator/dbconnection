const express=require("express")
const {register,createUser}=require("../controllers/userController");
const router=express.Router();

router.post("/register",register);
router.get("/create",createUser);


module.exports=router;