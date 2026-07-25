import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Завантажує буфер зображення у Cloudinary.
 * @param {Buffer} buffer - буфер файлу (наприклад req.file.buffer з multer memoryStorage)
 * @param {string} userId - використовується для унікального public_id
 * @returns {Promise<object>} результат завантаження Cloudinary (містить secure_url тощо)
 */
export const saveFileToCloudinary = (buffer, userId) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'avatars',
        public_id: `avatar_${userId}`,
        overwrite: true,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      },
    );

    uploadStream.end(buffer);
  });
};
