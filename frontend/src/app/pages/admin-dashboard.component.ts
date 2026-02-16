import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="grid gap-4 md:grid-cols-2">
      <div class="rounded bg-white p-4 shadow">
        <h2 class="text-lg font-semibold">Occupancy</h2>
        <p>Total Units: {{ occupancy?.total_units || 0 }}</p>
        <p>Occupied: {{ occupancy?.occupied_units || 0 }}</p>
        <p>Available: {{ occupancy?.available_units || 0 }}</p>
        <p>Rate: {{ occupancy?.occupancy_rate || 0 }}%</p>
      </div>
      <div class="rounded bg-white p-4 shadow">
        <h2 class="text-lg font-semibold">Mock Payments</h2>
        <p>Records: {{ payment?.count || 0 }}</p>
        <ul class="mt-2 list-disc pl-5 text-sm">
          <li *ngFor="let row of payment?.payments">
            {{ row.tenant }} - {{ row.unit_number }} - ${{ row.monthly_amount }} ({{ row.status }})
          </li>
        </ul>
      </div>
    </section>
  `
})
export class AdminDashboardComponent implements OnInit {
  occupancy: any;
  payment: any;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.occupancyReport().subscribe((data) => (this.occupancy = data));
    this.api.paymentReport().subscribe((data) => (this.payment = data));
  }
}
