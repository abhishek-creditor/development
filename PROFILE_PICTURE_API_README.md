# Profile Picture Upload API

This API allows users to upload profile pictures to AWS S3 and update their profile image URL in the database.

## Endpoint

```
POST /api/user/updateProfilePictureS3
```

## Authentication

This endpoint requires authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Request

### Content-Type
```
multipart/form-data
```

### Form Data
- `profilePicture` (file): The image file to upload
  - Supported formats: JPG, JPEG, PNG, GIF, WEBP
  - Maximum file size: 5MB

## Response

### Success Response (200)
```json
{
  "success": true,
  "message": "Profile picture updated successfully",
  "data": {
    "user": {
      "id": "user-uuid",
      "first_name": "John",
      "last_name": "Doe",
      "image": "https://your-bucket.s3.region.amazonaws.com/profile-pictures/user-uuid/timestamp-randomstring.jpg"
    },
    "imageUrl": "https://your-bucket.s3.region.amazonaws.com/profile-pictures/user-uuid/timestamp-randomstring.jpg"
  }
}
```

### Error Responses

#### 400 - Bad Request
```json
{
  "success": false,
  "message": "Please provide a profile picture file"
}
```

#### 400 - File Size Too Large
```json
{
  "success": false,
  "message": "File size too large. Maximum size is 5MB"
}
```

#### 400 - Invalid File Type
```json
{
  "success": false,
  "message": "Only image files (jpg, jpeg, png, gif, webp) are allowed for profile pictures"
}
```

#### 401 - Unauthorized
```json
{
  "success": false,
  "message": "Access denied. Please login"
}
```

#### 404 - User Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

#### 500 - Internal Server Error
```json
{
  "success": false,
  "message": "Error uploading profile picture: <error-details>"
}
```

## Environment Variables Required

Make sure these environment variables are set:

```env
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=your-aws-region
S3_BUCKET_NAME=your-s3-bucket-name
```

## Features

1. **File Validation**: Only allows image files (JPG, JPEG, PNG, GIF, WEBP)
2. **File Size Limit**: Maximum 5MB per file
3. **Unique Filenames**: Generates unique filenames to prevent conflicts
4. **Old File Cleanup**: Automatically deletes the previous profile picture from S3
5. **Public Access**: Uploaded files are set to public-read for easy access
6. **Metadata**: Stores original filename, uploader ID, and upload date as metadata
7. **Error Handling**: Comprehensive error handling with meaningful messages

## File Storage Structure

Files are stored in S3 with the following structure:
```
profile-pictures/
├── user-uuid-1/
│   ├── timestamp-randomstring1.jpg
│   └── timestamp-randomstring2.png
└── user-uuid-2/
    └── timestamp-randomstring3.gif
```

## Example Usage

### Using cURL
```bash
curl -X POST \
  http://localhost:9000/api/user/updateProfilePictureS3 \
  -H 'Authorization: Bearer your-jwt-token' \
  -F 'profilePicture=@/path/to/your/image.jpg'
```

### Using JavaScript/Fetch
```javascript
const formData = new FormData();
formData.append('profilePicture', fileInput.files[0]);

const response = await fetch('/api/user/updateProfilePictureS3', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ' + token
  },
  body: formData
});

const result = await response.json();
console.log(result);
```

### Using Postman
1. Set method to `POST`
2. Set URL to `http://localhost:9000/api/user/updateProfilePictureS3`
3. Add header: `Authorization: Bearer your-jwt-token`
4. Set body to `form-data`
5. Add key: `profilePicture` (type: File)
6. Select your image file
7. Send request

## Notes

- The API automatically handles cleanup of old profile pictures
- Files are stored with public-read permissions for easy access
- Each user's files are stored in their own folder for better organization
- The API returns both the updated user object and the image URL
- If S3 deletion of old files fails, the operation continues (old files may remain in S3) 