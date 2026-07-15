import z from "zod";

export const loginValidator = z.object({
    email: z
        .email("Introduce un correo electrónico válido."),
    password: z
        .string()
        .min(8, "La contraseña debe tener al menos 8 caracteres."),
});

export type LoginFormData = z.infer<typeof loginValidator>;