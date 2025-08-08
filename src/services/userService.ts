import { prismaClient } from "../lib/db"
import {createHmac, randomBytes} from "node:crypto"
import JWT from "jsonwebtoken";

const JWT_SECRET="My_SECRET_KEY";
export interface CreateUserPayload {
    firstName : string
    lastName : string
    email : string
    password : string
}

export interface GetUserTokenPayload {
    email : string
    password : string
}

class UserService {
    public static createUser(payload : CreateUserPayload) {
        const salt = randomBytes(32).toString('hex')
    
        return prismaClient.user.create({
            data : {
                ...payload,
                salt : salt,
                password : UserService.generateHash(payload.password,salt),
            }
        })
    }

    private static generateHash(password : string,salt : string) {
        return createHmac('sha256',salt).update(password).digest('hex')
    }

    private static getUserByEmail(email : string) {
        return prismaClient.user.findUnique({
            where : {
                email : email
            }
        })
    }

    public static async getUserToken(payload : GetUserTokenPayload) {
        const {email, password} = payload;
        const user = await UserService.getUserByEmail(email);

        if(!user) {
            throw new Error('user not found');
        }
        const userHashPassword = UserService.generateHash(password,user.salt);

        if(userHashPassword !== user.password) {
            return new Error('Incorrect Password')
        }

        const jwt = JWT.sign({
            id : user.id,
            email : user.email
        },JWT_SECRET);

        return jwt;
    }

    public static getUserById(id : string) {
        return prismaClient.user.findUnique({where : {id}});
    }

    public static decodeJWTToken(token : string | undefined) {
        if (!token) {
            throw new Error("User not logged In");
        }
        return JWT.verify(token,JWT_SECRET);
    }
}

export default UserService;