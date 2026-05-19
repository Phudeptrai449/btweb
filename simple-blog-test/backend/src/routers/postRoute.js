const Post = require("../models/Post");
const { Router } = require("express");
const router = Router();

router.get("/api/posts", async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.post("/api/post", async (req, res) => {
    try {
        const { slug, title, description } = req.body;
        if (!slug || !title || !description) {
            return res.status(400).json({ message: "Thiếu slug, title hoặc description" });
        }
        const post = await Post.create({ slug, title, description });

        return res.status(201).json(post);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.get("/api/posts/:slug", async (req, res) => {
    try {
        const slug = req.params.slug;
        const post = await Post.findOne({slug});

        if (!post) {
            return res.status(404).json({ message: "Không tìm thấy bài viết" });
        }

        return res.status(200).json(post);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.put("/api/posts/:slug", async (req, res) => {
    try {
        const slug = req.params.slug;
        const {title, description} = req.body;
        const updatePost = await Post.findOneAndUpdate(
            {slug},
            {slug, title, description},
            { new: true }
        )
        if (!updatePost) {
            return res.status(404).send({message: "Khong tim thay"});
        }
        return res.status(200).send({message: "Cap nhat thanh cong"});

    } catch (error){
        return res.status(500).send({message : error.message});
    }
})

router.delete("/api/posts/:slug", async (req, res) => {
    try {
        const deletePost = await Post.findOneAndDelete({slug : req.params.slug});
        if(!deletePost) {
            return res.status(404).json({ message: "Không tìm thấy bài viết để xóa" });
        }
        return res.status(200).json({ message: "Đã xóa bài viết thành công" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
})


router.put("/api/posts/:slug/comment/:commentId", async (req, res) => {
    try {
        const slug = req.params.slug;
        const commentId = req.params.commentId;
        const post = await Post.findOneAndUpdate({ slug, "comments._id": commentId  },req.body, {new : true});
        if (!post) {
            return res.status(400).json({ message: "Update that bai" })
        }
        
        await post.save();
        return res.status(201).json({message: "Update thành công"});
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
})


router.delete("/api/posts/:slug/comment/:commentId", async(req, res) => {
    try {
        const slug = req.params.slug;
        const commentId = req.params.commentId;
        const post = await Post.findOne({slug});
        if (!post) {
            return res.status(400).json({ message: "Khong tim thay bai viet" })
        }
        const comment = post.comments.id(commentId);
        comment.deleteOne()
        await post.save();
        
        return res.status(200).json({
            message: "Xóa comment thành công"
        });
        
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
})


module.exports = router;