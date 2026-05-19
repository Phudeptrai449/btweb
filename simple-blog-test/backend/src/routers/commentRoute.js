const Post = require("../models/Post");
const { Router } = require("express");
const router = Router();

router.get("/api/posts/:slug/comment", async (req, res) => {
    try {
        const slug = req.params.slug;
        const post = await Post.findOne({ slug });
        if (!post) {
            return res.status(400).json({ message: "Khong tim thay bai viet" })
        }
        return res.status(200).json(post.comments);
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
})

router.post("/api/posts/:slug/comment", async (req, res) => {
    try {
        const slug = req.params.slug;
        const post = await Post.findOne({ slug });
        if (!post) {
            return res.status(400).json({ message: "Khong tim thay bai viet" })
        }
        post.comments.push(req.body);
        await post.save();
        return res.status(201).json({message: "Thêm comment thành công"});
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
})



module.exports = router;













































// router.delete("/api/posts/:slug/comment/:commentId", async (req, res) =>{
//     try {
//         const slug = req.params.slug;
//         const commentId = req.params.commentId;
//         const post = await Post.findOne({slug});
//         if(!post){
//             return res.status(404).json("Không tìm thấy bài viết");
//         }
//         const comment = post.comments.id(commentId);
//         comment.deleteOne();
//         return res.status(200).json("Thành Công")
//     } catch (error) {
//         return res.status(500).json({message: error.message});
//     }
// })