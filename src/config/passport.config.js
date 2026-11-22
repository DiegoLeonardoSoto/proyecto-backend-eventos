import passport from "passport";

import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy } from "passport-jwt";

import bcrypt from 'bcrypt'
import { UserModel } from "../models/user.model.js";
import { config } from "dotenv";
import { createHash, isValidPassword } from "../utils/hash.js";
import { cookieExtractor } from "../utils/cookieExtractor.js";

passport.use(
    'register',
    new LocalStrategy({
        usernameField: 'email',
        passReqToCallback: true
    },
    async (req, email, password, done) => {

      try {
          const { first_name, last_name } = req.body

          // IMPORTANTE: esta condicion puede no complirse si faltan password o email
          //
          // Por defecto, passport-local comprueba que existan los campos email y password antes de ejecutar el callback.
          // Si falta alguno de esos dos campos, Passport rechaza la solicitud directamente y devuelve un error 401 con
          // {"status": "error", "message": "Missing credentials"}
          //
          //SOLUCION: un middleware previo para validar campos
          //
          //NOTA: si faltan first_name o last_name si entra en la condicion
          //
          // if (!first_name || !last_name || !email || !password) {
          //     return done(null, false, {message:'Todos los campos son obligatorios', status: 400})
          // }

          const normalizedEmail = email.toLowerCase().trim()
          const userExits = await UserModel.findOne({ email: normalizedEmail })

          if (userExits) {
              return done(null, false, {message: 'Ya existe un usuario registrado con ese mail', status:409})
          }

          const hashedPassword = await createHash(password)

          const newUser = await UserModel.create({
              first_name,
              last_name,
              email: normalizedEmail,
              password: hashedPassword,
              role: 'user'
          })

          return done(null,newUser)

      } catch (error) {
          done(error)
      }

    }
    )
)

passport.use(
    'login',
    new LocalStrategy(
        {
          usernameField: 'email'
        },
        async (email, password, done) => {
            try {
              const normalizedEmail = email.toLowerCase().trim()
              const userExits = await UserModel.findOne({ email: normalizedEmail })

                if (!userExits) {
                    return done(null, false, {
                        message: 'Credencíales inválidas',
                        status: 401
                })
                }

                const validPassword = await isValidPassword(password, userExits.password)

                if (!validPassword) {
                    return done(null, false, {
                        message: 'Credencíales inválidas',
                        status: 401
                    })
                }

              return done(null,userExits)
            } catch (error) {
              done(error)
          }
        }
    )
)

passport.use(
    'current',
    new JwtStrategy({
        jwtFromRequest: cookieExtractor,
        secretOrKey: process.env.JWT_SECRET
    },
        async (jwtPayload, done) => {
            try {
                const user = await UserModel.findById(jwtPayload.id)

                if (!user) {
                    return done(null, false, {
                        message:'Usuario no encontrado'
                    })
                }

                return done(null,user)
          } catch (error) {
            done(error)
          }
    }
    )
)
