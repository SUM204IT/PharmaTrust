// const Manufacturer = require("../models/Manufacturere")
// const OTP = require("../models/OTP")
// const otpGenerator = require("otp-generator");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");

// exports.manufacturerSignup = async (req, res) => {
//   try {

//     const {
//       companyName,
//       email,
//       password,
//       licenseNumber,
//       gstNumber,
//       factoryAddress,
//       otp
//     } = req.body;

//     const certificateUrl = req.file ? req.file.path : null;

//     // 1️⃣ Check required fields
//     if (
//       !companyName || !email || !password || !licenseNumber || !gstNumber ||
//       !factoryAddress || !otp
//     ) {
//       return res.status(400).json({
//         message: "All fields are required"
//       });
//     }

//     // 2️⃣ Check duplicate email
//     const existingUser = await Manufacturer.findOne({ email });

//     if (existingUser) {
//       return res.status(400).json({
//         message: "Email already registered"
//       });
//     }

//    // 3️⃣ Validate License format
// // const licenseRegex = /^[A-Z0-9-]+$/; // old
// const licenseRegex = /^[A-Z0-9/-]+$/; // new, allows slashes
// if (!licenseRegex.test(licenseNumber)) {
//   return res.status(400).json({
//     message: "Invalid license number format"
//   });
// }

//     // 4️⃣ Validate GST number
//     const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}Z[A-Z0-9]{1}$/;

//     if (!gstRegex.test(gstNumber)) {
//       return res.status(400).json({
//         message: "Invalid GST number"
//       });
//     }

//     //check if otp is correct or not
//     const recentOTP = await OTP.findOne({email}).sort({createdAt: -1})
//     if(!recentOTP){
//       return res.status(400).json({
//         success:false,
//         message:"OTP not found"
//       })
//     }

//     if(recentOTP.otp!=otp){
//       return res.status(404).json({
//         success:false,
//         message:"Invalid otp"
//       })
//     }

//     //hashed password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // 5️⃣ Save manufacturer

//     const newManufacturer = await Manufacturer.create({
//       companyName,
//       email,
//       password:hashedPassword,
//       role: "manufacturer",
//       organization: companyName,
//       licenseNumber,
//       gstNumber,
//       factoryAddress,
//       certificateUrl,
//       status: "pending",
//       image:`https://api.dicebear.com/5.x/initials/svg?seed=${companyName}`
//     })

//     res.status(201).json({
//       message: "Signup successful. Waiting for regulator approval.",
//       newManufacturer
//     });

//   } catch (error) {

//     res.status(500).json({
//       message: "Server error",
//       error:error.message
//     });

//   }
// };

// exports.manufacturerLogin = async(req, res) => {
//     try {
//         const {email, password, role}=req.body;

//         if(!email || !password){
//             return res.status(404).json({
//                 status:false,
//                 message:"Please fill all the fields"
//             })
//         }
        
//         const manufacturer=await Manufacturer.findOne({email});
//         if(!user){
//             return res.status(403).json({
//                 success:false,
//                 message:"manufacturer does not exists"
//             })
//         }

//         //generate JWT, after password matching
//         if(await bcrypt.compare(password, user.password)){
//             const payload = {
//                 email:user.email,
//                 id:user._id,
//                 accountType:role,
//             }
//             const token=jwt.sign(payload, process.env.JWT_SECRET, {
//                 expiresIn:"2h",
//             })
//             user.token = token;
//             user.password=undefined;

//             //create cookie
//             const options={
//                 expires:new Date(Date.now() + 3*34*60*60*1000),
//                 httpOnly:true
//             } 
//             res.cookie("token", token, options).status(200).json({
//                 success:true,
//                 role,
//                 token,
//                 user,
//                 message:"Loggen In successfully"
//             })
//         }
//         else{
//             return res.status(401).json({
//                 success:false,
//                 message:"Password is incorrect"
//             })
//         }
//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             success:false,
//             message:"User logged in failed, Try again"
//         })
//     }
// }


// controllers/manufacturerController.js
const Manufacturer = require("../models/Manufacturer")
const Batch = require("../models/Batch");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Get logged in manufacturer info
exports.getMe = async (req, res) => {
  try {
    const manufacturer = await Manufacturer.findById(req.user.id);
    res.json(manufacturer);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Signup
exports.signup = async (req, res) => {
  try {
    const { companyName, companyEmail, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);

    const manufacturer = await Manufacturer.create({
      companyName,
      companyEmail,
      password: hashed,
      avatar: `https://api.dicebear.com/5.x/initials/svg?seed=${companyName}`,
    });

    res.status(201).json({ message: "Signup successful", manufacturer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { companyEmail, password } = req.body;
    const user = await Manufacturer.findOne({ companyEmail });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Incorrect password" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};