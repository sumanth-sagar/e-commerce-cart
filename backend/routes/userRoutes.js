import express from "express"
import  bcrypt from "bcryptjs"
import  jwt  from "jsonwebtoken"
import User from "../models/User"
import  auth from "../middleware/auth"

const router = express.Router();

router.post("/register", async (req, res) => {
    const {username, password} = req.body;
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({username, password: hash});
    res.json(user)
})

// router.post("/login", async (req, res)=>{
//     const {username, password} = req.body 
//     const user = await User.findOne({username});
//     if (!user) return res.status(400).send("User not found")
    
//     const match = await bcrypt.compare(password, user.password)
//     if (!match) return res.status(400).send("Wrong password")
//         const token = jwt.sign({id: user._id}, 
//     proccess.env.JWT_SECRET);
//     res.json({token})
// });

// POST /users/login
router.post('/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user) return res.status(400).send('Invalid username/password');

  // Check if user is already logged in on another device
  if (user.token) {
    return res.status(403).send('User is already logged in on another device.');
  }

  const validPass = await bcrypt.compare(req.body.password, user.password);
  if (!validPass) return res.status(400).send('Invalid username/password');

  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);

  // Save token to DB to "lock" the session
  user.token = token;
  await user.save();

  res.header('Authorization', token).send({ token });
});

// POST /users/logout
router.post('/logout', auth, async (req, res) => {
  try {
    // Clear the token in the DB to allow future logins
    req.user.token = null;
    await req.user.save();
    res.send('Logged out successfully');
  } catch (err) {
    res.status(500).send('Error during logout');
  }
});


export default router