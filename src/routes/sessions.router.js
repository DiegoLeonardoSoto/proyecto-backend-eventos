import { Router } from "express";
import { validateBody } from "../middlewares/validate.middleware.js";
import { createUserBodySchema } from "../schemas/user.schema.js";
import { loginSessionBody } from "../schemas/session.schema.js";
import { auth } from "../middlewares/auth.middleware.js";
import { current, loginUser, logoutUser, registerUser } from "../controllers/sessions.controller.js";

const router = Router()

router.post(
    '/register',
    validateBody(createUserBodySchema),
    auth('register'),
    registerUser
)

router.post(
    '/login',
    validateBody(loginSessionBody),
    auth('login'),
    loginUser
)

router.get(
    '/current',
    auth('current'),
    current
)

router.post(
    '/logout',
    logoutUser
)

export default router
