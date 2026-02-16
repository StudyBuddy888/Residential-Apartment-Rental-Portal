import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="bg-brand-700 text-white">
      <div class="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <a routerLink="/" class="font-semibold">Rental Portal</a>
        <a routerLink="/resident" class="text-sm">Resident</a>
        <a routerLink="/resident/bookings" class="text-sm">My Bookings</a>
        <a routerLink="/admin" class="text-sm">Admin</a>
        <a routerLink="/admin/towers" class="text-sm">Towers</a>
        <a routerLink="/admin/units" class="text-sm">Units</a>
        <a routerLink="/admin/amenities" class="text-sm">Amenities</a>
        <a routerLink="/admin/bookings" class="text-sm">Bookings</a>
        <a routerLink="/admin/tenants" class="text-sm">Tenants</a>
      </div>
    </nav>
  `
})
export class NavbarComponent {}
