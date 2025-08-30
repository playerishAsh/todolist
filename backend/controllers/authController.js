const User = require("../models/User"); 
const bcrypt = require("bcryptjs");    
const jwt = require("jsonwebtoken");   

//REGISTER 
exports.register = async (req, res) => {
  try {
    //name, email, and password from the request body
    const {name, email, password} = req.body;

    //check if a user with the given email already exists in the database
    let user = await User.findOne({email});
    if (user) return res.status(400).json({msg:"User exists"});

    // Generate a salt and hash the password for security
    const salt = await bcrypt.genSalt(10);        
    const hashedPass = await bcrypt.hash(password, salt); 

    // Create a new user instance with hashed password
    user = new User({name, email, password: hashedPass});
    await user.save();

    // Generate a JWT token containing the user ID, valid for 1 day
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ token, user: { id: user._id, name, email } });
  } catch (err) {
    
    res.status(500).json({ msg: err.message });
  }
};

// LOGIN 
exports.login = async (req, res) => {
  try {
    //email and password from the body
    const {email, password} = req.body;

    //finduser in database by use of email
    const user = await User.findOne({email});
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    //compare entered password with hashed password stored in DB
    const isMatch = await bcrypt.compare(password,user.password);
    if (!isMatch) return res.status(400).json({ msg:"Invalid credentials"});

    //generate a JWT token containing the user ID, valid for 1 day
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({token,user:{id:user._id, name:user.name, email}});

  } catch (err) {
    //handle any errors and send a 500 status code
    res.status(500).json({msg: err.message});
  }
};
