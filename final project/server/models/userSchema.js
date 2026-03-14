const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({

    username:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    tokens:[
        {
            token:{
                type:String,
                required:true
            }
        }
    ]

});


//  Generate JWT Token
userSchema.methods.generateAuthToken = async function(){

    try{

        const token = jwt.sign(
            {_id:this._id},
            process.env.SECRET_KEY,
            {expiresIn:"1d"}
        );

        this.tokens = this.tokens.concat({token:token});

        await this.save();

        return token;

    }catch(error){

        console.log(error);

    }

};


//  Password Hashing (Fixed)
userSchema.pre('save', async function(){

    if(this.isModified('password')){
        this.password = await bcryptjs.hash(this.password,10);
    }

});


// Create Model
const Users = mongoose.model("USER",userSchema);

module.exports = Users;