import dotenv from 'dotenv';
dotenv.config({path:"../.env"});

import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import {MongoClient} from "mongodb"
const mongodbclient = new MongoClient(process.env.MONGO_URL)


async function dbconnection() {
    try {
       await mongodbclient.connect()
        console.log("Db connect successfully")
    } catch (error) {
        console.log(error)
    }
}

dbconnection()

