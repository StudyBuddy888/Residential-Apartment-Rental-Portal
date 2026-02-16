import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="rounded bg-white p-6 shadow">
      <h1 class="mb-4 text-2xl font-semibold">Resident Registration</h1>
      <form class="space-y-3" (ngSubmit)="submit()">
        <input class="w-full rounded border p-2" [(ngModel)]="fullName" name="fullName" placeholder="Full Name" required />
        <input class="w-full rounded border p-2" [(ngModel)]="email" name="email" type="email" placeholder="Email" required />
        <input class="w-full rounded border p-2" [(ngModel)]="password" name="password" type="password" placeholder="Password" required />
        <button class="rounded bg-brand-500 px-4 py-2 text-white" type="submit">Create Account</button>
      </form>
      <p *ngIf="message" class="mt-2 text-sm text-green-700">{{ message }}</p>
      <p *ngIf="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
    </section>
  `
})
export class RegisterComponent {
  fullName = "";
  email = "";
  password = "";
  message = "";
  error = "";

  constructor(private api: ApiService, private router: Router) {}

  submit(): void {
    this.error = "";
    this.message = "";

    this.api.register({ full_name: this.fullName, email: this.email, password: this.password }).subscribe({
      next: () => {
        this.message = "Registration successful. Redirecting to login...";
        setTimeout(() => this.router.navigateByUrl("/"), 1000);
      },
      error: (err) => {
        this.error = err?.error?.error || "Registration failed";
      }
    });
  }
}
