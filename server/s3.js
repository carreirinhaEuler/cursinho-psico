import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import dotenv from 'dotenv/config';

const s3 = new S3Client({
    endpoint: process.env.S3_ENDPOINT,
    credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY,
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY
    },
    // sslEnabled: false,        // ❌ remova — provedores em nuvem usam HTTPS
    s3ForcePathStyle: true,      // ⚠️ mantenha se o provedor exigir path-style (R2, MinIO); remova se for AWS S3 puro
    region: process.env.S3_REGION || 'us-east-1', // ✅ melhor deixar configurável
})
