const User = require('../models/User');
const jwt = require('jsonwebtoken');

const bcrypt = require('bcryptjs');

class AuthenticationService {
    async registerUser(name, email, password) {
        const user = await User.findOne({email});
        if(user){
            throw new Error('User already exists');
        }
        const newUser = new User({
            name,
            email,
            password
        });
        await newUser.save();
        return newUser;
    }
}

module.exports = new AuthenticationService();