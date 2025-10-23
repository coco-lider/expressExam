const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readData = require("../utils/myReadFile");
const writeData = require("../utils/myWriteFile");


module.exports = {
    async GET_ALL_POSTS(req, res) {
        try {
            let posts = await readData('posts.json');
            let { title, description, userId } = req.query;

            let result = posts.filter((post) => {
                if (title && post.title !== title) return false;
                if (description && post.description !== description) return false;
                if (userId && post.userId != userId) return false;
                return true;
            });

            return res.json(result);
        } catch (error) {
            globalError(error, res)
        }
    },

    async CREATE_POST(req, res) {
        try {
            let posts = await readData('posts.json');
            let newPost = req.body;
            newPost = { id: posts.length ? posts.at(-1).id + 1 : 1, ...newPost };
            posts.push(newPost)
            await writeData("posts.json", posts)
            return res.status(201).json({ message: 'Post create successfull', status: 201 });
        } catch (error) {
            globalError(error, res)
        }
    },

    async UPDATE_POST(req, res) {
        try {
            let posts = await readData('posts.json');
            let newPost = req.body;
            let { id } = req.params;
            let index = posts.findIndex(post => post.id == id);
            if (index == -1) throw new ClientError('Post not found', 404);
            posts[index] = { ...posts[index], ...newPost };
            await writeData('posts.json', posts);
            return res.json({ message: 'Post update successfull', status: 200 })
        } catch (error) {
            globalError(error, res)
        }
    },

    async DELETE_POST(req, res) {
        try {
            let posts = await readData('posts.json');
            let newPost = req.body;
            let { id } = req.params;
            let index = posts.findIndex(post => post.id == id);
            if (index == -1) throw new ClientError('Post not found', 404);
            posts.splice(index, 1);
            await writeData('posts.json', posts);
            return res.json({ message: 'Post delete successfull', status: 200 })
        } catch (error) {
            globalError(error, res)
        }
    },

    async GET_BY_ID_POST(req, res) {
        try {
            let posts = await readData('posts.json');
            let { id } = req.params;
            let post = posts.find(post => post.id == id);
            if (!post) throw new ClientError('Post not found', 404);
            return res.json(post)
        } catch (error) {
            globalError(error, res)
        }
    }
}