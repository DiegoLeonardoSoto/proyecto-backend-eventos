import { CurrentUserDTO } from "../dto/CurrentUserDTO.js"
import { generateToken } from "../utils/jwt.js"

export class SessionsController {
  #sessionsService

  constructor(sessionsService) {
    this.#sessionsService = sessionsService
  }

  registerUser = async (req, res) => {
    // try {
    //   const user = await this.#sessionsService.registerUser(req.body)
    //   return res.status(201).json({
    //     status: "success",
    //     payload: user,
    //   })
    // } catch (error) {
    //   const statusCode = error.statusCode || 500
    //   return res.status(statusCode).json({
    //     status: "error",
    //     message: error.message,
    //   })
    // }

      res.status(201).json({
          status: 'success',
          message: "Usuario registrado correctamente",
          payload: {
              id: req.user._id,
              first_name: req.user.first_name,
              last_name: req.user.last_name,
              email: req.user.email,
              role: req.user.role
          }
      })

  }

  loginUser = async (req, res) => {
      // try {
      //       const token = await this.#sessionsService.loginUser(req.body)

      //       return res
      //           .cookie('currentUser', token, {
      //               httpOnly: true,
      //               maxAge: 60 * 60 * 1000,
      //               sameSite: 'lax',
      //               secure: process.env.NODE_ENV === 'production'
      //           })
      //           .status(200)
      //           .json({
      //           status: "success",
      //           message: "Login correcto",
      //       })

      //   } catch (error) {
      //       const statusCode = error.statusCode || 500
      //       return res.status(statusCode).json({
      //           status: "error",
      //           message: error.message
      //       })
      // }

      const tokenUser = {
        id: req.user._id,
        email: req.user.email,
        role: req.user.role
      }

      const token = generateToken(tokenUser)

      res.cookie('currentUser', token, {
          httpOnly: true,
          maxAge: 60 * 60 * 1000,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production'
      })

      res.status(200).json({
          status: 'success',
          message: 'Login correcto'
      })

  }

    current = async (req, res) => {
      const userDTO = new CurrentUserDTO(req.user)
      res.status(200).json({
          status: 'success',
          payload: userDTO
      })
  }

  logoutUser = async (req, res) => {
      res.clearCookie('currentUser')
      res.status(200).json({
          status: 'success',
          message: 'Sesión cerrada'
      })
  }
}
