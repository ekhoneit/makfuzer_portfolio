"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { auth } from "@/lib/server/auth";
import { prisma } from "@/lib/server/db";
import { adminEnv, safeEqual, syncAdminUser } from "@/lib/server/admin";
import { clearHits, clientIp, isRateLimited, recordHit } from "@/lib/server/rate-limit";
import { loginSchema } from "@/lib/validators";

export type LoginState = { error?: string };

const WINDOW = 15 * 60 * 1000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ip = await clientIp();
  const ipKey = `login:${ip}`;
  const globalKey = "login:global";

  // Both limits checked in parallel — one round-trip instead of two.
  const [ipLimited, globalLimited] = await Promise.all([
    isRateLimited(ipKey, 5, WINDOW),
    isRateLimited(globalKey, 100, 60 * 60 * 1000),
  ]);
  if (ipLimited || globalLimited) {
    return { error: "Too many attempts. Please try again in 15 minutes." };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  let env: ReturnType<typeof adminEnv>;
  try {
    env = adminEnv();
  } catch {
    return { error: "Admin login is not configured on the server." };
  }

  // Evaluate both comparisons (no short-circuit) to keep timing uniform.
  const emailOk = parsed.success ? safeEqual(parsed.data.email, env.email) : false;
  const passOk = parsed.success ? safeEqual(parsed.data.password, env.password) : false;

  if (!parsed.success || !emailOk || !passOk) {
    await Promise.all([recordHit(ipKey), recordHit(globalKey)]);
    await sleep(400 + Math.floor(Math.random() * 400));
    return { error: "Invalid email or password." };
  }

  const signIn = async () =>
    auth.api.signInEmail({
      body: { email: env.email, password: env.password },
      headers: await headers(),
    });

  let token: string | undefined;
  try {
    // Fast path: the DB user already matches env → sign in directly.
    // Slow path (first login, or ADMIN_PASSWORD changed in env): sync the user, then retry once.
    try {
      token = (await signIn()).token;
    } catch {
      await syncAdminUser();
      token = (await signIn()).token;
    }
  } catch (err) {
    console.error("[admin] sign-in failed", err);
    return { error: "Sign-in failed. Check server logs." };
  }

  // Housekeeping runs after the response is sent, so the user isn't kept waiting:
  // keep only this new session (single active admin session) and reset the counter.
  after(async () => {
    await Promise.all([
      prisma.session.deleteMany({ where: { user: { email: env.email }, NOT: { token } } }),
      clearHits(ipKey),
    ]).catch((e) => console.error("[admin] post-login cleanup", e));
  });

  redirect("/admin_panel");
}

export async function logoutAction() {
  try {
    await auth.api.signOut({ headers: await headers() });
  } catch {
    /* already signed out */
  }
  redirect("/admin_panel/login");
}
