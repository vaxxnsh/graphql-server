import { ApolloServer, BaseContext } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import express from 'express';
import cors from 'cors';
import { graphServer } from './graphql/graphql.js';
import UserService from './services/userService.js';


const PORT = Number(process.env.PORT) || 8000;


async function startServer(port : number,graphServer : ApolloServer) {
    const app = express();


    app.get('/status',(req,res) => {
        res.json({
            message : "server is up!"
        });
    });

    await graphServer.start();
    app.use(cors());
    app.use(express.json());
    app.use('/graphql',expressMiddleware(
        graphServer,
        {
            context : async ({req}) => {
                const token = req.headers['authorization'];
                const user = UserService.decodeJWTToken(token)
                return {
                    userToken : token,
                    madeBy : 'vaxxnsh'
                }
            }
        }
    ));

    app.listen(port,() => {
        console.log("Server started at PORT : ",port);
    });
}

startServer(PORT,graphServer);

