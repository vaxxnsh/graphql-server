import { prismaClient } from "../lib/db"
import {createHmac, randomBytes} from "node:crypto"

export interface CreateUserPayload {
    firstName : string
    lastName : string
    email : string
    password : string
}

class UserService {
    public static createUser(payload : CreateUserPayload) {
        const salt = randomBytes(32).toString()
        const hashedPassword = createHmac('sha256',salt).update(payload.password).digest('hex')
        return prismaClient.user.create({
            data : {
                ...payload,
                salt : salt,
                password : hashedPassword,
            }
        })
    }
}

export default UserService;