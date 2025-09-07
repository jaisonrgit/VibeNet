const config = {
   appwriteUrl : String(import.meta.env.VITE_VIBENET_APPWRITE_URL),
   appwriteProjectId : String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
   appwriteDatabaseId : String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
   appwriteBucketId : String(import.meta.env.VITE_APPWRITE_BUCKET_ID),

   appwriteProfilesCollectionId : String(import.meta.env.VITE_APPWRITE_PROFILES_COLLECTION_ID),
   appwritePostsCollectionId : String(import.meta.env.VITE_APPWRITE_POSTS_COLLECTION_ID),
   appwriteFollowersCollectionId : String(import.meta.env.VITE_APPWRITE_FOLLOWERS_COLLECTION_ID),
   appwriteLikesCollectionId : String(import.meta.env.VITE_APPWRITE_LIKES_COLLECTION_ID),
   appwriteCommentsCollectionId : String(import.meta.env.VITE_APPWRITE_COMMENTS_COLLECTION_ID),
}

export default config