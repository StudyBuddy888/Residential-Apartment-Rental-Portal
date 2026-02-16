import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { NavbarComponent } from "./layout/navbar.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="mx-auto max-w-6xl p-4">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {}
