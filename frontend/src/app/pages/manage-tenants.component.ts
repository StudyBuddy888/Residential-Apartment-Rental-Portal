import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="rounded bg-white p-4 shadow">
      <h1 class="mb-4 text-2xl font-semibold">Manage Tenants</h1>
      <table class="w-full border text-left text-sm">
        <thead class="bg-slate-100">
          <tr>
            <th class="border p-2">Name</th>
            <th class="border p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let tenant of tenants">
            <td class="border p-2">{{ tenant.full_name }}</td>
            <td class="border p-2">{{ tenant.email }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class ManageTenantsComponent implements OnInit {
  tenants: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.adminTenants().subscribe((data) => (this.tenants = data));
  }
}
