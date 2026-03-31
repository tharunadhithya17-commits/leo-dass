let users = [];

const findUser = (username) => {
    return users.find(u => u.username === username);
};

const addUser = (user) => {
    users.push(user);
};

module.exports = {
    findUser,
    addUser
};