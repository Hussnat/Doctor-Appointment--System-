const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  specialization: { type: String },
experience:{type:Number},
fee:{type:Number}
});

doctorSchema.pre('save',async function(next) {
  if(!this.istModified(this.password)) return next;
  const salt=await bcrypt.genSalt(10);
  this.password=await bcrypt.hash(this.password,salt);
  next();
  
})

doctorSchema.methods.matchPassword=async function (eneteredPassword) {
  return await bcrypt.compare(eneteredPassword,this.password)
  
}
module.exports = mongoose.model("Doctor", doctorSchema);
