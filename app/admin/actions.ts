"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAdminSession,
  createAdminSessionToken,
  isAdminAuthenticated,
  setAdminSession,
} from "../../lib/admin-auth";
import { savePageContent } from "../../lib/site-pages";
import { pageContent, type PageSlug } from "../content/pages";

function getAdminPassword() {
  const password = process.env.CMS_ADMIN_PASSWORD;
  if (!password) {
    throw new Error("CMS_ADMIN_PASSWORD must be set");
  }

  return password;
}

export async function login(formData: FormData) {
  const submittedPassword = formData.get("password");
  if (typeof submittedPassword !== "string") {
    redirect("/admin?error=invalid");
  }

  const expectedHash = createHash("sha256")
    .update(getAdminPassword())
    .digest();
  const submittedHash = createHash("sha256").update(submittedPassword).digest();

  if (!timingSafeEqual(expectedHash, submittedHash)) {
    redirect("/admin?error=invalid");
  }

  await setAdminSession(createAdminSessionToken());
  redirect("/admin");
}

export async function logout() {
  await clearAdminSession();
  redirect("/admin");
}

function readText(formData: FormData, name: string, maxLength: number) {
  const value = formData.get(name);
  if (
    typeof value !== "string" ||
    value.trim().length === 0 ||
    value.length > maxLength
  ) {
    redirect("/admin?error=validation");
  }

  return value.trim();
}

export async function publishPage(formData: FormData) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin");
  }

  const submittedSlug = formData.get("slug");
  if (
    typeof submittedSlug !== "string" ||
    !Object.hasOwn(pageContent, submittedSlug)
  ) {
    redirect("/admin?error=validation");
  }

  const slug = submittedSlug as PageSlug;
  const title = readText(formData, "title", 160);
  const eyebrow = readText(formData, "eyebrow", 100);
  const description = readText(formData, "description", 1000);
  const bodyValue = formData.get("body");

  if (typeof bodyValue !== "string" || bodyValue.length > 20000) {
    redirect("/admin?error=validation");
  }

  await savePageContent(slug, {
    title,
    eyebrow,
    description,
    body: bodyValue.trim(),
  });

  revalidatePath("/");
  revalidatePath(`/${slug}`);
  redirect(`/admin?published=${slug}`);
}
