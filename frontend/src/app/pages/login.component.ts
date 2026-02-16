import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { ApiService } from "../core/api.service";
import { AuthService } from "../core/auth.service";

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="rounded bg-white p-6 shadow">
      <h1 class="mb-4 text-2xl font-semibold">Login</h1>
      <form class="space-y-3" (ngSubmit)="submit()">
        <input class="w-full rounded border p-2" [(ngModel)]="email" name="email" type="email" placeholder="Email" required />
        <input class="w-full rounded border p-2" [(ngModel)]="password" name="password" type="password" placeholder="Password" required />
        <button class="rounded bg-brand-500 px-4 py-2 text-white" type="submit">Sign In</button>
      </form>
      <p class="mt-2 text-sm text-slate-600">No account? <a class="text-brand-700" href="/register">Register</a></p>
      <p *ngIf="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
    </section>
  `
})
export class LoginComponent {
  email = "";
  password = "";
  error = "";

  constructor(private api: ApiService, private auth: AuthService, private router: Router) {}

  submit(): void {
    this.error = "";
    this.api.login({ email: this.email, password: this.password }).subscribe({
      next: (res: any) => {
        this.auth.setSession(res.access_token, res.user.role);
        if (res.user.role === "admin") {
          this.router.navigateByUrl("/admin");
          return;
        }
        this.router.navigateByUrl("/resident");
      },
      error: (err) => {
        this.error = err?.error?.error || "Login failed";
      }
    });
  }
}
