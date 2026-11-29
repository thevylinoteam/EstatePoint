// Fictional data for demo purposes only. This is a demo login with no
// backend: anyone who reads the code can see these details.

export const DEMO_EMAIL = "admin@estatepoint.example";
export const DEMO_PASSWORD = "EstateDemo2027";

export type AdminUser = {
  name: string;
  role: string;
  email: string;
  avatar?: string;
};

export const DEMO_USER: AdminUser = {
  name: "Demo Manager",
  role: "Admin",
  email: DEMO_EMAIL,
};
