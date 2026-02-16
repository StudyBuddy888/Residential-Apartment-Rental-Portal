import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class AuthService {
  setSession(token: string, role: string): void {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
  }

  clearSession(): void {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }

  getRole(): string | null {
    return localStorage.getItem("role");
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem("token");
  }
}
