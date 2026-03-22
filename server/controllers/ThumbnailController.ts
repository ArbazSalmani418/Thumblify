import { Request, Response } from 'express';
import Thumbnail from '../models/Thumbnail.js';
import { HfInference } from '@huggingface/inference';
import path from 'path';
import fs from 'fs';
import {v2 as cloudinary} from 'cloudinary'

const stylePrompts = {
    'Bold & Graphic': 'eye-catching thumbnail, bold typography, vibrant colors, expensive facial reaction, dramatic lighting, high contrast, click-worthy composition, professional style',
    'Tech/Futuristic': 'futuristic thumbnail, sleek modern design, digital UI elements, glowing accents, holographic effects, cyber-tech aesthetic, sharp lighting, high-tech atmosphere',
    'Minimalist': 'minimalist thumbnail, clean layout, simple shapes, limited color palette, plenty of negative space, modern flat design, clear focal point',
    'Photorealistic': 'photorealistic thumbnail, ultra-realistic lighting, natural skin tones, candid moment, DSLR-style photography, lifestyle realism, shallow depth of field',
    'Illustrated': 'illustrated thumbnail, custom digital illustration, stylized characters, bold outlines, vibrant colors, creative cartoon or vector art style',
}

const colorSchemeDescriptions = {
     vibrant: 'vibrant and energetic colors, high saturation, bold contrasts, eye-catching palette',
    sunset: 'warm sunset tones, orange pink and purple hues, soft gradients, cinematic glow',
    forest: 'natural green tones, earthy colors, calm and organic palette, fresh atmosphere',
    neon: 'neon glow effects, electric blues and pinks, cyberpunk lighting, high contrast glow',
    purple: 'purple-dominant color palette, magenta and violet tones, modern and stylish mood',
    monochrome: 'black and white color scheme, high contrast, dramatic lighting, timeless aesthetic',
    ocean: 'cool blue and teal tones, aquatic color palette, fresh and clean atmosphere',
    pastel: 'soft pastel colors, low saturation, gentle tones, calm and friendly aesthetic',
}

export const generateThumbnail = async (req:Request , res:Response) => {
    try {
        const {userId} = req.session;
        const {title,prompt: user_prompt,style, aspect_ratio,color_scheme,text_overlay} = req.body;

        const thumbnail = await Thumbnail.create({
            userId,
            title,
            prompt_used: user_prompt,
            user_prompt,
            style,
            aspect_ratio,
            color_scheme,
            text_overlay,
            isGenerating: true
        })

        const hf = new HfInference(process.env.HF_TOKEN);

        if (!process.env.HF_TOKEN) {
            throw new Error('HF_TOKEN is not set in environment variables');
        }

        let prompt= `Create a ${stylePrompts[style as keyof typeof stylePrompts]} for:"${title}"`;
        if(color_scheme){
            prompt +=`Use a ${colorSchemeDescriptions[color_scheme as keyof typeof colorSchemeDescriptions]} color scheme.`
        }

        if(user_prompt){
            prompt += `Additional details: ${user_prompt}`
        }

        prompt +=`Thumbnail should be ${aspect_ratio}, visually stunning and designed to maximize click-through rates. Make it bold, professional, and impossible to ignore!`

        // Generate image using Hugging Face SDXL (reliable free model)
        const response = await hf.textToImage({
            model: 'black-forest-labs/FLUX.1-schnell',
            provider: 'hf-inference',
            inputs: prompt,
            parameters: {
                width: aspect_ratio === '16:9' ? 1024 : aspect_ratio === '9:16' ? 576 : 1024,
                height: aspect_ratio === '16:9' ? 576 : aspect_ratio === '9:16' ? 1024 : 1024,
                num_inference_steps: 20,
                guidance_scale: 7.5
            }
        });

        // Convert blob to buffer
        const arrayBuffer = await response.arrayBuffer();
        const finalBuffer = Buffer.from(arrayBuffer);

        const filename = `final-output-${Date.now()}.png`;
        const filePath = path.join('images' , filename);

        //create the image directory if it doesn't exist
        fs.mkdirSync('images', {recursive:true})

        //save the image to the server
        fs.writeFileSync(filePath, finalBuffer!);

        const uploadResult = await cloudinary.uploader.upload(filePath, {resource_type: 'image'})

        thumbnail.image_url = uploadResult.url;
        thumbnail.isGenerating = false;
        await thumbnail.save()

        res.json({message: "Thumbnail generated successfully", thumbnail})

        //remove the image from the server after uploading to cloudinary
        fs.unlinkSync(filePath)


        
    } catch (error: any) {
        console.log(error);
        res.status(500).json({message: error.message});
        
    }

}

//Controlers for deleting thumbnails

export const deleteThumbnail = async (req:Request , res:Response) =>{
    try {
        const {id} = req.params;
        const {userId} = req.session;

        await Thumbnail.findOneAndDelete({_id: id, userId})

        res.json({message: 'Thumbnail deleted successfully'});

        
    } catch (error: any) {
        console.log(error);
        res.status(500).json({message:error.message});
        
        
    }

}