export class UserService {
  #usersRepository

  constructor(usersRepository) {
    this.#usersRepository = usersRepository
  }

  async registerUser(newUser) {
    return this.#usersRepository.createUser(newUser)
  }

  async findUserByEmail(email) {
    return this.#usersRepository.findUserByEmail({ email })
  }

  async findUserById(id) {
    return this.#usersRepository.findUserById(id)
  }
}
