const User = require('../models/User');
exports.createUser = async (req, res) => {
    try{
        const user = await User.create(req.body);
        res.status(201).json(user);
    }catch(error){
        res.status(500).json({error: error.message});
    }
};

exports.getUsers = async (req, res) => {
    
    const users = await User.findAll();
    res.json(users);
};

exports.getUser = async (req, res) => {
    const users = await User.findByPk(req.params.id);
    res.json(users);
}

exports.updateUser = async (req, res) => {
    const user = await User.findByPk(req.params.id);
    if(user){
        await user.update(req.body);
        res.json(user);
    }else{
        res.status(404).json({error: 'User not found'});
    }
}

exports.deleteUser = async (req, res) => {
    const user = await User.findByPk(req.params.id);
    if(user){
        await user.destroy();
        res.json({message: 'User deleted'});
    }else{
        res.status(404).json({error: 'User not found'});
    }

}
