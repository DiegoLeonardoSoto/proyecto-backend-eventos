import passport from "passport"

/**
¿Por qué un middleware para passport.authenticate?

Sin un callback personalizado, Passport responde con un 401 y el texto
"Unauthorized" cuando falla la autenticación, ignorando los mensajes
personalizados que devuelve cada estrategia en `info`.
Esto genera respuestas distintas al formato de respuesta de la API.
Este middleware unifica el comportamiento:

1. Error real → next(error), lo maneja el error handler.
2. Auth fallida → JSON { status, message } con los datos de `info`.
3. Éxito → guarda el usuario en req.user.
*/
export const auth = (strategyName) => {
    return (req, res, next) => {
        passport.authenticate(
            strategyName,
            { session: false },
            (error, user, info) => {

                  if (error) {
                      return next(error);
                  }

                  if (!user) {
                      return res.status(info?.status || 401).json({
                          status: 'error',
                          message: info?.message || 'Error de autenticación'
                      });
                  }

                  req.user = user;
                  return next();
       })(req, res, next);
    }
}
