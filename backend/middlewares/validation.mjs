import { body } from "express-validator";

export const Formvalidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .trim()
    .isAlpha()
    .withMessage("Name contains only letters")
    .custom((value) => {
      if (value.toLowerCase() === "admin") {
        throw new Error(`Username '${value}' is not allowed`);
      }
      return true;
    })
    .customSanitizer((value) => value.toLowerCase()),
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),
  body("date").custom((value) => {
    const dateRegex = /^\d{4}\-(0[1-9]|1[0-2])\-(0[1-9]|[12][0-9]|3[01])$/;
    if (!dateRegex.test(value)) {
      throw new Error("Please provide a valid date");
    }
    return true;
  }),
  body("message")
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ min: 10, max: 1000 })
    .withMessage("message must be between 10 to 1000 characters"),
];
