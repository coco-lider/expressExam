const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readData = require("../utils/myReadFile");
const writeData = require("../utils/myWriteFile");


module.exports = {
    async REGISTER(req, res) {
        try {
            let users = await readData('users.json');
            let newUser = req.body;
            let check = users.some(u => newUser.username == u.username || newUser.email == u.email)
            if (check) {
                throw new ClientError('previously registered with this username or email', 400)
            };

            if (!newUser.username || !newUser.email || !newUser.password) throw new ClientError('invalid json forma', 400);

            newUser = { id: users.length ? users.at(-1).id + 1 : 1, ...newUser };
            users.push(newUser);

            await writeData('users.json', users)

            return res.status(201).json({ success: true, message: "User register successfull", status: 201 });
        } catch (error) {
            globalError(error, res);
        }
    },

    async USER_LOGIN(req, res) {
        try {
            let userData = req.body;
            let users = await readData('users.json');
            let user = users.find(u => (u.username == userData.username || u.email == userData.email) && u.password == userData.password);
            if (!user) throw new ClientError('User not found', 404);

            res.json({ success: true, message: 'User login successfull', userInfo: user })
        } catch (error) {
            globalError(error, res);
        }
    }
}