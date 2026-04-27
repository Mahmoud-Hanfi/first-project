import * as zod from "zod"
export const myRegisterSchema = zod
  .object({
    name: zod
      .string("name must be text")
      .nonempty("name is required")
      .min(3, "min lenght is 3 char")
      .max(15, "max lenght is 15 char"),
    email: zod.email("invalid email").nonempty("email is required"),
    phone: zod
      .string()
      .regex(/^01[0125][0-9]{8}$/)
      .nonempty("phone is required"),
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        `password must contain 1 number (0-9)
password must contain 1 uppercase letters
password must contain 1 lowercase letters
password must contain 1 non-alpha numeric number
password is 8-16 characters with no space`,
      ),
    rePassword: zod.string().nonempty("confirm password is required"),
  })
  .refine(
    (object) => {
      return object.password === object.rePassword;
    },
    { error: "password and confirm password not match", path: [`rePassword`] },
  );


 export type RegisterSchemaType = zod.infer<typeof myRegisterSchema>





 export const LoginSchema = zod
  .object({
    
    email: zod.email("invalid email").nonempty("email is required"),
    
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        `password must contain 1 number (0-9)
password must contain 1 uppercase letters
password must contain 1 lowercase letters
password must contain 1 non-alpha numeric number
password is 8-16 characters with no space`,
      ),
   
  })
  


 export type LoginType = zod.infer<typeof LoginSchema>