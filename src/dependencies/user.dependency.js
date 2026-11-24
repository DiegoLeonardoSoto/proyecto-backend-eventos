import { UsersMongoDAO } from "../dao/users.dao.js"
import { UsersRepository } from "../repositories/users.repository.js"
import { UserService } from "../services/user.service.js"

const usersDAO = new UsersMongoDAO()
const usersRepository = new UsersRepository(usersDAO)
export const userService = new UserService(usersRepository)
