import z from "zod";

export const loginSessionBody = z.object({
    email: z.string({
        error: "Faltan campos obligatorios"
    })
        .trim()
        .toLowerCase()
        .pipe(z.email("El email no es válido")),

    password: z.string({
      error: "Faltan campos obligatorios"
  })
      .max(72, "La contraseña es demasiado larga"),
}).strict()
