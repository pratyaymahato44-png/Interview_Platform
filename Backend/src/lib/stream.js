import {StreamChat} from "stream-chat"
import {StreamClient} from "@stream-io/node-sdk"

const apiKey = process.env.STREAM_API_KEY
const apiSecret = process.env.STREAM_API_SECRET

if(!apiKey || !apiSecret){
    console.log("STREAM_API_KEY or STREAM_SECRET_KEY is missing")
}

export const chatClient = new StreamChat(apiKey, apiSecret)
export const  streamClient = new StreamClient(apiKey, apiSecret)

export const upsertStreamUser = async(userData) => {
    try {
        await chatClient.upsertUsers([userData])
        console.log("Stream User upserted succesfully : ",userData)
    } catch (error) {
        console.log("Frror upserting the Stream User", error);  
        throw error     
    }
}

export const deleteStreamUser = async(userId) => {
    try {
        await chatClient.deleteUserGroup(userId)
        console.log("Stream User deleted successfully : ", userId)
    } catch (error) {
        console.log("Error while deleting the Straem User",error)
        throw error
    }
}