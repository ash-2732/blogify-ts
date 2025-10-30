import { Router } from "express";
import { createBlogPost , getAllBlogPosts , getBlogPostById , updateBlogPostById , deleteBlogPostById } from "../controllers/blogController.ts";

import requireAuth from "../middlewares/auth.ts";
import upload from "../utils/uploader.ts";

const blogRouter = Router();

// create a new blog post
blogRouter.post('/createBlog' , requireAuth , upload.single('image') , createBlogPost );

// get all blog posts
blogRouter.get('/getBlog' , getAllBlogPosts );

// get a single blog post by ID
blogRouter.get('/:id' , getBlogPostById );

// update a blog post by ID
blogRouter.put('/updateBlog/:id' , requireAuth , upload.single('image') , updateBlogPostById );

// delete a blog post by ID
blogRouter.delete('/deleteBlog/:id' , requireAuth , deleteBlogPostById );

export default blogRouter;