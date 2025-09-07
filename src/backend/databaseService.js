import { Client, Databases, Query, ID } from "appwrite";
import config from "../config/config";



class DatabaseService {
    client = new Client();
    database;
    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId)
        this.database = new Databases(this.client)
    }

    async getUserProfile({ username }, limit = 1) {
        try {
            return await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteProfilesCollectionId,
                [
                    Query.limit(limit),
                    Query.equal("username", username)
                ]
            )
        }


        catch (error) {
            console.warn("Error :: ", error)
            throw new Error("Error Please try again")
        }
    }

    async getUserProfileByUserId({ userId }, limit = 1) {
        try {
            return await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteProfilesCollectionId,
                [
                    Query.limit(limit),
                    Query.equal("userId", userId)
                ]
            )
        }


        catch (error) {
            console.warn("Error :: ", error)
            throw new Error("Error Please try again")
        }
    }

    async createProfile({ userId, username, name, profilePic = "", bio = "" }) {
        try {
            return await this.database.createDocument(
                config.appwriteDatabaseId,
                config.appwriteProfilesCollectionId,
                ID.unique(),
                { userId, username, name, profilePic, bio }
            )
        }
        catch (error) {
            console.warn("Error :: ", error)
            throw new Error("profile Creation failed!")
        }
    }

    async updateProfile(documentId, newData = {}) {

        if (typeof (newData) === "object" && newData?.username) {
            const { username } = newData
            const isUsernameAvailable = await this.getUserProfile({ username })
            if (isUsernameAvailable?.total <= 1) {
                try {
                    return await this.database.updateDocument(
                        config.appwriteDatabaseId,
                        config.appwriteProfilesCollectionId,
                        documentId,
                        { ...newData }
                    )
                } catch (error) {
                    console.warn("Error :: ", error)
                    throw new Error("Profile updation failed")
                }
            }

            else {
                throw new Error("something went wrong")
            }


        }

        else {
            try {
                return await this.database.updateDocument(
                    config.appwriteDatabaseId,
                    config.appwriteProfilesCollectionId,
                    documentId,
                    { ...newData }
                )
            } catch (error) {
                console.warn("Error :: ", error)
                throw new Error("Profile updation failed")
            }
        }
    }

    async viewProfile({ username }) {
        try {
            const userProfile = await this.getUserProfile({ username })
            if (userProfile?.total === 1) {
                return userProfile.documents[0]
            }

            else {
                throw new Error("user not found")
            }
        }

        catch (error) {
            console.warn("Error :: ", error)
            throw new Error("user not found")
        }
    }

    async deleteProfile(username) {
        try {
            const documentId = await this.getUserProfile({ username })
            if (documentId?.total === 1) {
                try {
                    return await this.database.deleteDocument(
                        config.appwriteDatabaseId,
                        config.appwriteProfilesCollectionId,
                        documentId.documents[0].$id
                    )
                }

                catch (error) {
                    console.warn("Error :: ", error)
                    throw new Error("something went wrong error!!")
                }
            }

        } catch (error) {
            console.warn("Error :: ", error)
            throw new Error("something went wrong error!!")
        }
    }


    // post document codes



    async createPost({ ownerId, storageId, title, content, ownerUsername }) {
        try {
            return await this.database.createDocument(
                config.appwriteDatabaseId,
                config.appwritePostsCollectionId,
                ID.unique(),
                { ownerId, storageId, title, content, ownerUsername }
            )
        } catch (error) {
            console.warn("Error :: ", error)
            // throw new Error("Post creation failed")
        }
    }


    async updatePost(documentId, newData = {}) {
        try {
            return await this.database.updateDocument(
                config.appwriteDatabaseId,
                config.appwritePostsCollectionId,
                documentId,
                { ...newData }

            )
        } catch (error) {
            console.warn("Error :: ", error)
            throw new Error("post update failed! please try again later")
        }
    }


    async viewPost(documentId) {


        try {
            return await this.database.getDocument(
                config.appwriteDatabaseId,
                config.appwritePostsCollectionId,
                documentId,
            )
        } catch (error) {
            console.warn("Error :: ", error)
            throw new Error("post view failed! please try again later")
        }
    }

    async viewPosts(offset = 0, limit = 10) {
        try {
            const posts = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwritePostsCollectionId,
                [
                    Query.orderDesc("$createdAt"),
                    Query.orderDesc("$updatedAt"),
                    Query.offset(offset),
                    Query.limit(limit)
                ]
            )

            if (posts?.documents.length > 0) {
                return posts
            }
            else throw new Error("no post found")
        }

        catch (error) {
            console.warn("Error :: ", error)
            throw new Error("fetch post failed!")
        }
    }


    async getUserAllPosts(offset = 0, limit = 10, { ownerId }) {
        
        try {
            const result = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwritePostsCollectionId,
                [
                    Query.equal("ownerId", ownerId),
                    Query.offset(offset),
                    Query.limit(limit),
                    Query.orderDesc("$createdAt")
                ]
            )
            if (result.documents.length > 0 && result.total > 0) {
                
                return result
            }
            else {
                return false
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    async getUserTotalPostCount({ ownerId, ownerUsername }) {
        try {
            const result = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwritePostsCollectionId,
                [
                    Query.equal("ownerId", ownerId),
                    Query.equal("ownerUsername", ownerUsername),
                    Query.limit(1)
                ]
            )

            return result.total
        } catch (error) {
            console.log(error)
            return 0
        }

    }

    async deletePost(documentId) {
        try {
            return await this.database.deleteDocument(
                config.appwriteDatabaseId,
                config.appwritePostsCollectionId,
                documentId,
            )
        }
        catch (error) {
            console.warn("Error :: ", error)
            console.warn(error)
            throw new Error("delete post failed!")
        }
    }


    // like post functions


    async likePost({ ownerId, userId, postId }) {
        try {
            const likeData = await this.database.createDocument(
                config.appwriteDatabaseId,
                config.appwriteLikesCollectionId,
                ID.unique(),
                { ownerId, userId, postId }
            )
            if (likeData) return likeData
            else return false
        }

        catch (error) {
            console.warn("Error :: ", error)
        }
    }

    async #fetchLikesCollections({ ownerId, userId, postId }, limit = 1) {
        
        try {

            const result = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteLikesCollectionId,
                [
                    Query.equal("ownerId", ownerId),
                    Query.equal("userId", userId),
                    Query.equal("postId", postId),
                    Query.limit(limit)
                ]
            )
            return result
        } catch (error) {
            console.warn("Error :: ", error)
            throw new Error("fetch likes error!!")
        }
    }


    async unLikePost({ ownerId, userId, postId }) {

        try {
            const fetchlikes = await this.#fetchLikesCollections({ ownerId, userId, postId })

            if (fetchlikes.total > 1) {
                console.warn("like mismatched!!!")
                return
            }

            if (fetchlikes.total === 1) {
                try {
                    await this.database.deleteDocument(
                        config.appwriteDatabaseId,
                        config.appwriteLikesCollectionId,
                        fetchlikes.documents[0].$id,
                    )

                }

                catch (error) {
                    console.warn("Error :", error?.message)
                }
            }

        }
        catch (error) {
            console.warn("Error :: ", error)
        }
    }

    async isUserLiked({ ownerId, userId, postId }) {
        try {
            const isLiked = await this.#fetchLikesCollections({ ownerId, userId, postId })
            
            if (isLiked.total === 0) return false  // not liked
            else if (isLiked.total === 1) return true  // already liked
            
        } catch (error) {
            console.warn("Error :: ", error)
        }
    }

    async totalLikes({ postId }) {
        try {
            
            const totalLike = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteLikesCollectionId,
                [
                    Query.equal("postId", postId),
                    Query.limit(1)
                ]
            )
            return totalLike.total
        }
        catch (error) {
            return "something is wrong"
            console.warn("something went wrong in fetching total error")
        }
    }

    //post comment
    async #fetchCommentsCollection(queries = []) {
        try {
            return await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteCommentsCollectionId,
                queries
            )
        } catch (error) {
            console.warn(error)
        }
    }

    async createComment({
        postId,
        Post_Author_Id,
        Comment_Owner_Id,
        commentText,
        Comment_Owner_Username,
    }) {
        try {
            await this.database.createDocument(
                config.appwriteDatabaseId,
                config.appwriteCommentsCollectionId,
                ID.unique(),
                {
                    postId,
                    Post_Author_Id,
                    Comment_Owner_Id,
                    commentText,
                    Comment_Owner_Username,
                }
            )
        } catch (error) {
            console.log(error)
        }
    }

    async listComments(offset = 0, limit = 10, { postId }) {
        try {
            const comments = await this.#fetchCommentsCollection([
                Query.orderDesc("$createdAt"),
                Query.equal("postId", postId),
                Query.offset(offset * limit),
                Query.limit(limit),
            ])
            console.log(comments)
            if (comments.documents.length > 0) {
                return comments
            }
            else {
                return null
            }
        } catch (error) {
            console.log(error)
            return null
        }

    }


    async updateComment(documentId, commentText = "") {
        try {
            await this.database.updateDocument(
                config.appwriteDatabaseId,
                config.appwriteCommentsCollectionId,
                documentId,
                { commentText: commentText }
            )
        } catch (error) {
            console.warn(error)
        }

    }

    async deleteCommment({documentId}){
        await this.database.deleteDocument(
            config.appwriteDatabaseId,
            config.appwriteCommentsCollectionId,
            documentId
        )
    }

    // follwers

    async followCreator({ ownerId, userId }) {
        try {
            const res = await this.database.createDocument(
                config.appwriteDatabaseId,
                config.appwriteFollowersCollectionId,
                ID.unique(),
                { ownerId, userId }
            )

            if (res) return true
            else return false
        }

        catch (error) {
            console.warn(error, "lineeeeeee 395")
            return false
        }
    }


    async unFollowCreator({ ownerId, userId }) {
        let documentId = undefined
        try {
            const res = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteFollowersCollectionId,
                [
                    Query.equal("ownerId", ownerId),
                    Query.equal("userId", userId),
                    Query.limit(1)
                ]
            )

            documentId = res.documents[0].$id


        }
        catch (error) {
            console.log("Error :: ", error)
        }

        try {
            await this.database.deleteDocument(
                config.appwriteDatabaseId,
                config.appwriteFollowersCollectionId,
                documentId,
            )

            return false
        } catch (error) {
            console.warn(error)
        }
    }

    async isUserFollowingThisCreator({ ownerId, userId }) {
        try {
            const isFollowing = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteFollowersCollectionId,
                [
                    Query.equal("ownerId", ownerId),
                    Query.equal("userId", userId),
                    Query.limit(1)
                ]
            )
            if (isFollowing.total === 1) return true // user is follwing
            else if (isFollowing.total === 0) return false // user is not follwing
            else if (isFollowing.total > 1) console.warn("count mismatch error") // logical error
        } catch (error) {
            console.warn(error)
        }
    }



    async getTotalFollowers({ ownerId }) { // ownerId === current user id
        try {
            const res = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteFollowersCollectionId,
                [
                    Query.equal("ownerId", ownerId),
                    Query.limit(1)
                ]
            )

            return res.total
        } catch (error) {
            console.warn(error)
        }
    }

    async getTotalFollowing({ ownerId }) {
        try {
            const res = await this.database.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteFollowersCollectionId,
                [
                    Query.equal("userId", ownerId),
                    Query.limit(1)
                ]
            )

            return res.total
        } catch (error) {
            console.warn(error)
        }
    }



}


const databaseService = new DatabaseService()

export default databaseService