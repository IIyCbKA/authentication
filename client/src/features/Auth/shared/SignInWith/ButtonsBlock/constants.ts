import { Github, Google, Yandex, XIcon } from "@/assets/icons";
import type { ButtonElement } from "./types";

export const ELEMENTS_LIST: ButtonElement[] = [
  {
    icon: Github,
    provider: "github",
    label: "Continue with GitHub",
  },
  {
    icon: Google,
    provider: "google",
    label: "Continue with Google",
  },
  {
    icon: Yandex,
    provider: "yandex",
    label: "Continue with Yandex",
  },
  {
    icon: XIcon,
    provider: "x",
    label: "Continue with X",
  },
];
