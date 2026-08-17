import { randomUUID } from 'crypto';
import { AWS_REGION, BUCKET_NAME } from '../helpers/constants.js';
import { GetUploadURLBody } from '../types/files.js';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({});

const encodeS3Key = (key: string) =>
  key
    .split('/')
    .map(part => encodeURIComponent(part))
    .join('/');

const normalizeFileName = (fileName: string) =>
  fileName.trim().replace(/[^a-zA-Z0-9._-]/g, '-');

export const getUploadURLService = async (body: GetUploadURLBody) => {
  const bucketName = BUCKET_NAME;
  const region = AWS_REGION;
  const normalizedFileName = normalizeFileName(body.fileName);
  const key = `uploads/${randomUUID()}-${normalizedFileName}`;

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    ContentType: body.fileType,
  });

  const uploadSingedURL = await getSignedUrl(s3Client, command, {
    expiresIn: 60 * 15,
  });

  const publicUrl = `https://${bucketName}.s3.${region}.amazonaws.com/${encodeS3Key(key)}`;

  return {
    uploadSingedURL,
    publicUrl,
  };
};
