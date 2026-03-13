// const mongoose = require("mongoose");

// const manufacturerSchema = new mongoose.Schema({

// companyName: {
//     type:String,
//     required:true
// },
// email: {
//     type:String,
//     required:true
// },

// licenseNumber: {
//     type:String,
//     required: true
// },

// gstNumber: {
//     type:String,
//     required: true
// },

// factoryAddress: {
//     type:String,
//     required: true
// },

// certificateUrl: {
//     type:String,
// },

// password: {
//     type:String,
//     required: true
// },
// image:{
//     type:String
// },
// status: {
// type: String,
// default: "pending"
// }

// });

// module.exports = mongoose.model("Manufacturer", manufacturerSchema);

// models/Manufacturer.js
const mongoose = require("mongoose");

const manufacturerSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  companyEmail: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "manufacturer" },
  status: { type: String, default: "pending" }, // pending, approved, blocked
  avatar: { type: String },
});

module.exports = mongoose.model("Manufacturer", manufacturerSchema);