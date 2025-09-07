import { Client,Storage,ID } from "appwrite";
import config from "../config/config";
class StorageService{
    constructor(){
        this.client = new Client()
        .setEndpoint(config.appwriteUrl)
        .setProject(config.appwriteProjectId)

        this.storage = new Storage(this.client)
    }

    async upLoadPost(mediaFile){
        try {
         return await this.storage.createFile(
            config.appwriteBucketId,
            ID.unique(),
            mediaFile,           
        )
        } catch (error) {
            console.warn(error)
            // throw new Error("File Upload failed!")
        }
    }

    async viewPostFile(fileId){
        try {
          const fileUrl = this.storage.getFileView(
                config.appwriteBucketId,
                fileId
            )
            
            return fileUrl
        } catch (error) {
            console.log(error)
        }
    }

    async deletePost(fileId){
        try{
            this.storage.deleteFile(
            config.appwriteBucketId,
            fileId,            
        )
        }
        catch(error){
            console.warn(error)
            // throw new Error(error)
        }
    }

     

    async upLoadProfilePic(mediaFile){
         try {
         return await this.storage.createFile(
            config.appwriteBucketId,
            ID.unique(),
            mediaFile,           
        )
        } catch (error) {
            console.warn(error)
            // throw new Error("File Upload failed!")
        }
    }



    async deleteProfilePic(fileId){
        try{
            this.storage.deleteFile(
            config.appwriteBucketId,
            fileId,            
        )
        }
        catch(error){
            console.warn(error)
            // throw new Error(error)
        }
    }

    async viewProfilePic(fileId){
        try {
          const res = this.storage.getFileView(
                config.appwriteBucketId,
                fileId
            )

            if(res) return res
            else return ""
        } catch (error) {
            return ""
        }
    }
     getAvatar(fileId){
        try {
          const res = this.storage.getFileView(
                config.appwriteBucketId,
                fileId
            )

            if(res) return res
            else return ""
        } catch (error) {
            return ""
        }
    }
}

const storageService = new StorageService()

export default storageService