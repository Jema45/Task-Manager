const express = require('express');
const User = require('../models/User');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.get('/', (req, res) =>{
    res.send('User route working')
});

//register a user
router.post('/register', async (req, res) =>{
try{
     const {name, email, password} = req.body;
   const user = new User({ name, email, password });

    await user.save();
    res.status(201).send({user, message : "User created Successfully"});
}
catch(err){
    res.status(400).send({error: err.message});
}

});

//login a user
router.post('/login', async (req, res)=> {
try{
    const{email, password}= req.body;
    const user = await User.findOne({email});

    if(!user){
        throw new Error('Unable to login, invalid credentials');
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        throw new Error('Unable to login, invalid credentials')
    }

    const token = jwt.sign({
        id: user._id.toString()
    }, process.env.JWT_SECRET_KEY);
return res.status(200).send({ user, token, message: 'Login successful' });

}
catch(err){
    res.status(400).send({error: err.message});
}
});

module.exports = router; 