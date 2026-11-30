import { cookies } from "next/headers";
import { LANG_COOKIE, toLang, translator, type Lang } from "./lang";

/** The visitor's language, for server components. */
export async function getLang(): Promise<Lang> {
  return toLang((await cookies()).get(LANG_COOKIE)?.value);
}

/** t(arabic, english) for server components. */
export async function getT() {
  return translator(await getLang());
}
