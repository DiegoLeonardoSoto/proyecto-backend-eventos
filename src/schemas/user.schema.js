import z from "zod";

export const createUserBodySchema = z.object({
    first_name: z.string({
      error: "Faltan campos obligatorios"
  })
      .trim()
      .min(2, "El nombre debe tener al menos 2 caracteres")
      .max(50, "El nombre no puede superar los 50 caracteres"),

    last_name: z.string({
      error: "Faltan campos obligatorios"
  })
      .trim()
      .min(2, "El apellido debe tener al menos 2 caracteres")
      .max(50, "El apellido no puede superar los 50 caracteres"),

    email: z.string({
        error: "Faltan campos obligatorios"
    })
        .trim()
        .toLowerCase()
        .pipe(z.email("El email no es válido")),

    password: z.string({
      error: "Faltan campos obligatorios"
  })
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .max(72, "La contraseña es demasiado larga"),
}).strict()
