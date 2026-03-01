export type Role = "parent" | "lsa" | "admin"

export function getCurrentUser() {
  // Temporary mock login
  return {
    name: "Manish Soni",
    role: "admin" as Role,
  }
}