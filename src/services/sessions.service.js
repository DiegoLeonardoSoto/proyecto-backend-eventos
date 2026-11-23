export class SessionsService {
  #usersRepository

  constructor(usersRepository) {
    this.#usersRepository = usersRepository
  }

  async registerUser(newUser) {
    const user = await this.#usersRepository.createUser(newUser)

    return {
      id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role,
    }
  }

}
