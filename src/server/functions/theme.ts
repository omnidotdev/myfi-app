import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import { getCookie, setCookie } from "@tanstack/react-start/server";
import { z } from "zod";

const themeValidator = z.union([z.literal("light"), z.literal("dark")]);
const storageKey = "_preferred-theme";

type Theme = z.infer<typeof themeValidator>;

/**
 * Read the theme cookie. Server-only rather than a server function: it is only
 * called from inside another server function, so the client never references
 * it and the build leaves it out of the server function manifest, which made
 * every server-side call fail with "Server function info not found"
 */
const getTheme = createServerOnlyFn(
  async () => (getCookie(storageKey) || "light") as Theme,
);

const setTheme = createServerFn({ method: "POST" })
  .inputValidator(themeValidator)
  .handler(async ({ data }) => setCookie(storageKey, data));

export { getTheme, setTheme };

export type { Theme };
