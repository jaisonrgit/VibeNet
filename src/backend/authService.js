import { Client, Account, ID } from "appwrite"
import config from "../config/config"
class AuthService {
    client = new Client()
    account;
    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId)
        this.account = new Account(this.client)
    }

    async updateusername({ username }) {
        try {
            this.account.updatePrefs({
                username: username
            })
        } catch (error) {
            try {
                this.account.updatePrefs({
                    username: username
                })
            } catch (error) {
                throw new Error("user pref update failed!")
            }
        }
    }

    async createAccount({ email, password, name }) {
        try {

            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name,
            )
            if (userAccount) {
                return await this.loginAccount({ email, password })
            }

            else {
                throw new Error("Account creation failed! please try again.")
            }
        }
        catch (error) {

            throw new Error("Account creation failed! please try again.")
        }
    }


    async loginAccount({ email, password },username) {
        try {
           const userLoginData = await this.account.createEmailPasswordSession(email, password)
            await this.updateusername({username})
            return userLoginData

        }

        catch (error) {
            console.warn(error)
            throw new Error("Account Login failed! please try again.")
        }
    }

    async getCurrentUserAccount() {
        try {
            const currentUserData = await this.account.get()
            if (currentUserData) {
                return currentUserData
            }

            else {
                throw new Error("user session logout")
            }
        } catch (error) {
            console.log("Error :: ", error)
            throw new Error("user session logout")
        }
        return null
    }

    async logoutAccount() {
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.log(error)
        }
    }

    async deleteAccount() {
        try {
            await this.account.delete()
        } catch (error) {
            console.warn("Account deletion failed")
        }
    }


    async sendEmailVerification(){
        try{
          await this.account.createVerification(window.location.origin+"/verify-email")
          console.log("fine")
            
        }
        catch(error){
            throw new Error("vefication sent failed")
            
        }
    }

    async confirmEmailVerification({userId,secret}){
        try {
            await this.account.updateVerification(userId ,secret)
        } catch (error) {
            throw new Error("email vefication failed")
        }
    }
    
    async updatePassword({password,oldPassword}){
        try {
            await this.account.updatePassword(
                password,
                oldPassword,
            )
        } catch (error) {
            throw new Error(error)
            console.log(error)
        }
    }


    
   
    




}

const authservice = new AuthService()

export default authservice