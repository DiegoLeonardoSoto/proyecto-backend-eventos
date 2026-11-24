import passport from "passport";

import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy } from "passport-jwt";

import { userService }  from '../dependencies/user.dependency.js'
import { createHash, isValidPassword } from "../utils/hash.js";
import { cookieExtractor } from "../utils/cookieExtractor.js";
import { env } from "./env.config.js";

/**
¿Por qué no se valida el body dentro de las estrategias?

Passport comprueba que existan email y password antes de ejecutar la estrategia.
Si falta alguno, devuelve un 401 con: { status: 'error', message: 'Missing credentials' }
y la estrategia ni siquiera llega a ejecutarse.
Por eso, la validación con Zod se hace antes de llegar a Passport.
De esta forma, la estrategia solo se encarga de la lógica de negocio.
Zod → valida los datos del request.
Passport → se encarga de la autenticación y el registro.
*/

passport.use('register',
    new LocalStrategy({
        usernameField: 'email',
        passReqToCallback: true
    },
    async (req, email, password, done) => {

      try {
          const { first_name, last_name } = req.body

          const userExists = await userService.findUserByEmail(email)

          if (userExists) {
              return done(null, false, {message: 'Ya existe un usuario registrado con ese mail', status:409})
          }

          const hashedPassword = await createHash(password)

          const newUser = await userService.registerUser({
              first_name,
              last_name,
              email,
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

passport.use('login',
    new LocalStrategy(
        {
          usernameField: 'email'
        },
        async (email, password, done) => {
            try {
              const user = await userService.findUserByEmail(email)

                if (!user) {
                    return done(null, false, {
                        message: 'Credenciales inválidas',
                        status: 401
                    })
                }

                const validPassword = await isValidPassword(password, user.password)

                if (!validPassword) {
                    return done(null, false, {
                        message: 'Credenciales inválidas',
                        status: 401
                    })
                }

              return done(null, user)
            } catch (error) {
              done(error)
          }
        }
    )
)

passport.use('current',
    new JwtStrategy({
        jwtFromRequest: cookieExtractor,
        secretOrKey: env.JWT_SECRET
    },
        async (jwtPayload, done) => {
            try {
                const user = await userService.findUserById(jwtPayload.id)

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
