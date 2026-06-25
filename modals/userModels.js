const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt=require("jsonwebtoken");
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.generateToken=async ()=>{
try{
  return jwt.sigh({
    userId:this.id.toString(),
    email:this.email,
    isAdmin:this.isAdmin
  },
)
}
catch(error){

}
}

const User = mongoose.model("User", userSchema);

module.exports = User;