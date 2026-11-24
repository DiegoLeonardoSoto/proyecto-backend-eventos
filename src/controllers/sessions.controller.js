import { env } from "../config/env.config.js"
import { CurrentUserDTO } from "../dto/CurrentUserDTO.js"
import { UserDTO } from "../dto/UserDTO.js"
import { generateToken } from "../utils/jwt.js"

export const registerUser = async (req, res) => {
      const user = new UserDTO(req.user)
      res.status(201).json({
          status: 'success',
          message: "Usuario registrado correctamente",
          payload: user
      })

  }

export const loginUser = async (req, res) => {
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
          secure: env.NODE_ENV === 'production'
      })

      res.status(200).json({
          status: 'success',
          message: 'Login correcto'
      })

  }

export const current = async (req, res) => {
      const userDTO = new CurrentUserDTO(req.user)
      res.status(200).json({
          status: 'success',
          payload: userDTO
      })
  }

export const logoutUser = async (_, res) => {
      res.clearCookie('currentUser')
      res.status(200).json({
          status: 'success',
          message: 'Sesión cerrada'
      })
}
