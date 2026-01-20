const Blog = require("../model/Blog");

//create Blog
exports.createBlog = async (req, res) => {
    try{
        const blog = await Blog.create(req.body);
        res.status(201).json(blog);
    }catch(error){
        res.status(400).json({message: error.message});
    }
};

//GET all blogs
exports.getAllBlog = async (req, res) => {
    try{
        const blogs = await Blog.find().sort({createdAt: -1});
        res.status(200).json(blogs);
    }catch(error){
        res.status(500).json({message: error.message});
    }
}
//GET single blog
exports.getBlogbyId = async (req, res) => {
    try{
        const blog = await Blog.findById(req.params.id);
        if(!blog) return res.status(404).json({message: "Blog not found"});
        res.status(200).json(blog);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

//UPDATE blog
exports.updateBlog = async (req, res) => {
    try{
        const blog = await Blog.findByAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );
        res.status(200).json({blog});
    }catch(error){
        res.status(400).json({message: error.message});
    }
};

//DELETE blog
exports.deleteBlog = async (req, res) => {
    try{
        await Blog.findByIdAndDelete(req.params.id);
        res.status(200).json({message: "Blog deleted"});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};