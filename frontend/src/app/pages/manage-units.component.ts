import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="rounded bg-white p-4 shadow">
      <h1 class="mb-4 text-2xl font-semibold">Manage Units</h1>
      <table class="w-full border text-left text-sm">
        <thead class="bg-slate-100">
          <tr>
            <th class="border p-2">Tower</th>
            <th class="border p-2">Unit</th>
            <th class="border p-2">Bedrooms</th>
            <th class="border p-2">Rent</th>
            <th class="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let unit of units">
            <td class="border p-2">{{ unit.tower }}</td>
            <td class="border p-2">{{ unit.unit_number }}</td>
            <td class="border p-2">{{ unit.bedrooms }}</td>
            <td class="border p-2">${{ unit.monthly_rent }}</td>
            <td class="border p-2">{{ unit.status }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class ManageUnitsComponent implements OnInit {
  units: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.adminUnits().subscribe((data) => (this.units = data));
  }
}
