import type { Response } from 'express';
import Blog from '../models/Blog.ts';
import type { AuthRequest } from '../middlewares/auth.ts';

// create a new blog post
export const createBlogPost = async ( req: AuthRequest , res: Response ) => {
    try {
        const{ title , content} = req.body as {
            title: string;
            content: string;
        }
        if( !title || !content){
            return res.status(400).json({
                message: 'All fields are required!'
            })
        }

        const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
        const blog = await Blog.create({
            title,
            content,
            imageUrl,
            author: req.userId,
        })

        return res.status(201).json({
            blog,
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create blog post'
        })
    }
};

// get all blog posts
export const getAllBlogPosts = async ( req: AuthRequest , res: Response ) => {
    try {
        const blogs = await Blog.find().populate('author', 'name email').sort({ createdAt: -1 });

        return res.status(200).json({
            blogs,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to retrieve blog posts'
        })
    }
}

// get a single blog post by ID
export const getBlogPostById = async ( req: AuthRequest , res: Response ) => {
    try {
        const {id} = req.params as { id: string };
        const blog = await Blog.findById(id).populate('author', 'name email');
        if( !blog ){
            return res.status(404).json({
                message: 'Blog post not found'
            });
        }

        return res.status(200).json({
            blog,
        });
        
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to retrieve blog post'
        });
    }
}

// update a blog post by ID
export const updateBlogPostById = async ( req: AuthRequest , res: Response ) => {
    try {
        const {id} = req.params as { id: string };
        const blog = await Blog.findById(id);
        if( !blog ){
            return res.status(404).json({
                message: 'Blog post not found'
            });
        }

        if( String( blog.author ) != req.userId ){
            return res.status(403).json({
                message: 'You are not authorized to update this blog post'
            });
        }

        const { title , content } = req.body as {
            title?: string;
            content?: string;
        }

        if( typeof title === 'string' ) blog.title = title;
        if( typeof content === 'string' ) blog.content = content;

        if( req.file ){
            blog.imageUrl = `/uploads/${req.file.filename}`;
        }

        await blog.save();

        return res.status(200).json({
            blog,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to update blog post'
        });
    }
}

// delete a blog post by ID
export const deleteBlogPostById = async ( req: AuthRequest , res: Response ) => {
    try {
        const {id} = req.params as { id: string };
        const blog = await Blog.findById(id);
        if( !blog ){
            return res.status(404).json({
                message: 'Blog post not found'
            });
        }

        if( String( blog.author ) != req.userId ){
            return res.status(403).json({
                message: 'You are not authorized to delete this blog post'
            });
        }

        await blog.deleteOne();

        return res.status(200).json({
            message: 'Blog post deleted successfully'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to delete blog post'
        });
    }
}