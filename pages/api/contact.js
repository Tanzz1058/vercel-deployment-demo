import { MongoClient } from "mongodb";

const connectionString = `mongodb+srv://${process.env.mongodb_username}:${process.env.mongodb_password}@${process.env.mongodb_database}.a9fw9sm.mongodb.net/?appName=${process.env.mongodb_appname}`

 
 async function handler(req, res){
    if(req.method === 'POST'){
        const {email, name, message} = req.body;
        if(!email || !email.includes("@") || !message || message.trim() === ""){
            res.status(422).json({message: "Invalid input.", message: newMessage})
            return;
        }
        const newMessage = {
            email, name, message
        }

        let client;

        try{
            client = await MongoClient.connect('mongodb+srv://tanya:tanya@cluster0.a9fw9sm.mongodb.net/?appName=Cluster0')
        }catch(error){
            console.error('Connection error:', error);

            res.status(500).json({message: 'Error connecting to db'})
            return
        }

        const db = client.db();

        try{
            const result = await db.collection('messages').insertOne(newMessage);
            console.log('Insert result:', result);
            newMessage.id = result.insertedId;
        }catch(error){
            console.error('Insert error:', error);

            client.close()
            res.status(500).json({message: 'Storing msg failed'})
            return
        }
        client.close()

        res.status(201).json({message: "Success!", message: newMessage})
    }

}

export default handler