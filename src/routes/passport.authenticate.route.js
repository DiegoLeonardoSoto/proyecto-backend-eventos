import { Router } from "express";
import { sessionsController } from "../dependencies/user.dependency.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import { createUserBodySchema } from "../schemas/user.schema.js";
import { loginSessionBody } from "../schemas/session.schema.js";
import { auth } from "../middlewares/auth.middleware.js";

const router = Router()

router.post(
    '/register',
    validateBody(createUserBodySchema),
    auth('register'),
    sessionsController.registerUser
)

router.post(
    '/login',
    validateBody(loginSessionBody),
    auth('login'),
    sessionsController.loginUser
)

router.get(
    '/current',
    auth('current'),
    sessionsController.current
)

export default router
