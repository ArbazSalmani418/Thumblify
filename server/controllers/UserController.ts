import { Request, Response } from 'express';
import Thumbnail from '../models/Thumbnail.js';

//controller to get all user THumbnails
export const getUsersThumdnails = async (req: Request, res: Response) => {
    try {
        const{userId} = req.session;

        const thumbnails = await Thumbnail.find({userId}).sort({createdAt: -1})
        res.json({thumbnails})
        
    } catch (error : any ) {
        console.log(error);
        res.status(500).json({message: error.message})
        
    }
}

//controller to get single thumbnail of user
export const getThumbailbyId = async (req: Request, res: Response) => {
    try {
        const{userId} = req.session;

        const { id } = req.params;

        const thumbnail = await Thumbnail.findOne({userId, _id: id});
        res.json({thumbnail})
        
    } catch (error : any) {
        console.log(error);
        res.status(500).json({message: error.message})
        
    }
}
