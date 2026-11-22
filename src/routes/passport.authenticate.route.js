import { Router } from "express";
import passport from "passport";
import { sessionsController } from "../dependencies/user.dependency.js";

const router = Router()

router.post(
    '/register',
    (req, res, next) => {
        const { first_name, last_name, email, password } = req.body

        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Todos los campos son obligatorios'
            })
        }

        next()
    }
    ,
    (req, res, next) => {
    passport.authenticate('register', { session: false },
        (error, user, info) => {
            if (error) {
            return next(error)
            }

            if (!user) {
                return res.status(info.status || 401).json({
                    status: 'error',
                    message: info.message
                })
            }

            req.user = user
            next()
        }

    )(req,res,next)
    },
    sessionsController.registerUser
)

router.post(
    '/login'
    ,
    passport.authenticate('login', {
      session:false
    })
   ,
    sessionsController.loginUser
)

router.get(
    '/current',
    passport.authenticate('current', {
        session: false
    }),
    sessionsController.current
)

export default router
