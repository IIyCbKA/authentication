import { BRAND_NAME } from "@/shared/config/constants";
import type { FieldConfigMap } from "./types";

export const INPUT_ELEMENTS: FieldConfigMap = {
  username: {
    placeholder: "Username",
    name: "username",
  },
  password: {
    placeholder: "Password",
    name: "password",
  },
  passwordConfirmation: {
    placeholder: "Confirm password",
    name: "passwordConfirmation",
  },
  email: {
    placeholder: "E-mail address",
    name: "email",
  },
};

export const SIGN_UP_BUTTON_TEXT = "Sign Up";
export const TITLE_SCREEN = `Sign up to ${BRAND_NAME}`;
export const DESCRIPTION_TEXT = "Create your account to get started.";
