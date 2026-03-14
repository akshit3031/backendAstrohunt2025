// This file configures the Cloudinary service, which is a cloud-based image and video management service.
// It imports the Cloudinary library and sets up the configuration using environment variables for security.
//  The configuration includes the cloud name, API key, and API secret, which are necessary for authenticating
//  with the Cloudinary service. Finally, it exports the configured Cloudinary instance for use in other parts of the application.
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;
