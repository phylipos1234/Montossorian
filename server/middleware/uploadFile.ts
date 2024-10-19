// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck


import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv'
import fs from 'fs';
import asyncError from "../utils/asyncError";
import path from 'path';

dotenv.config()


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET
});


export const uploadFile = asyncError(
    async (req,res, next) => {
            const profilePicture = req.files.profilePicture[0];
            const transferCertificate = req.files.transferCertificate[0];
            const reportCard = req.files.reportCard[0];
            const parentProfilePicture = req.files.parentProfilePicture[0];

            const files = [profilePicture, transferCertificate, reportCard, parentProfilePicture];

           

            const uploadPromises = files.map(file => {
              const filePath = file.path;
              const fileExtension = path.extname(file.originalname).toLowerCase();
              let resourceType = "raw"
        
             
              if (['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.webp'].includes(fileExtension)) {
                resourceType = "image"
              }
        
              return cloudinary.uploader.upload(filePath, {
                resource_type: resourceType ,
                folder: 'montossorian',
              }).then(result => {
                
                fs.unlinkSync(filePath);
                return {url:result.secure_url,
                  fieldname:file.fieldname
                };
              })
            });
        
            const uploadResults = await Promise.all(uploadPromises);
            
            req.body.profilePicture = uploadResults.find(result => result.fieldname === 'profilePicture').url;
            req.body.transferCertificate = uploadResults.find(result => result.fieldname === 'transferCertificate').url;
            req.body.reportCard = uploadResults.find(result => result.fieldname === 'reportCard').url;
            req.body.parentProfilePicture = uploadResults.find(result => result.fieldname === 'parentProfilePicture').url;
            next();
        
            
         
  })











         



