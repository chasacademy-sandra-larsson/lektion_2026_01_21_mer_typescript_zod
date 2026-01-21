import { z } from "zod";

// Schema som visar hur vi ska validera vår input user
const UserSchema = z.object({
    name: z.string().min(2).max(20),
    age: z.number().positive(),
    email: z.email()
});


// Exempel på input data som kan komma från en användare (formulär)
const userData = {
    name: "Anders",
    age: 65,
    email: "anders@chasacademy.se"
}

// extract the inferred type - optional - superbra att slippa definera types / itnerfaces själv
type User = z.infer<typeof UserSchema>;


// parse() kastar ett fel om valideringen misslyckas
// try {
//     const validatedUser = UserSchema.parse(userData);
//     console.log(validatedUser);
// } catch(error) {
//     console.error("Valideringsfel", error)
// }

// finns också safeParse som returnar ett objekt istället för att det kastar ett fel
const result = UserSchema.safeParse(userData);
if(result.success) {
    console.log("Datan är giltig", result.data);
} else {
    console.log("Valideringfel", result.error);
}