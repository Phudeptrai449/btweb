const Post = require("../models/Post");
const { Router } = require("express");
const User = require("../models/User");
const router = Router();

router.post("/api/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const getUser = await User.findOne({ username, password });
        if (!getUser) {
            return res.status(404).send({ message: "Dang nhap that bai" })
        }
        return res.status(200).send({ message: "Dang nhap thanh cong" })
    }
    catch {
        return res.status(500).send({ message: "Loi ket noi" })
    }
});
router.post("/api/register", async (req, res) => {
    try {
        const { fullname, username, password } = req.body;
        const getUser = await User.findOne({username: username});
        if (getUser) {
            return res.status(404).json({ message: "Username tồn tại" })
        }
        const createdUser = User.create({fullname, username, password});
        return res.status(200).json({message: "Tao thanh cong"})
    } catch (error){
        return res.status(500).json({message: error.message});
    }

})
router.get("/api/users", async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
})


module.exports = router;