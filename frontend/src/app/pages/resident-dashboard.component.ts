import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="grid gap-4 md:grid-cols-2">
      <div class="rounded bg-white p-4 shadow md:col-span-2">
        <h1 class="text-2xl font-semibold">Browse Units</h1>
        <p class="text-slate-600">View flats, amenities, and request booking.</p>
      </div>

      <article *ngFor="let unit of units" class="rounded bg-white p-4 shadow">
        <h2 class="text-lg font-semibold">{{ unit.tower }} - {{ unit.unit_number }}</h2>
        <p>{{ unit.bedrooms }} BHK | ${{ unit.monthly_rent }}/month</p>
        <p class="text-sm">Status: <span class="font-medium">{{ unit.status }}</span></p>
        <p class="mt-2 text-sm">Amenities: {{ unit.amenities.join(', ') }}</p>
        <input class="mt-3 w-full rounded border p-2" [(ngModel)]="messageByUnit[unit.id]" placeholder="Message (optional)" />
        <button class="mt-2 rounded bg-brand-500 px-3 py-1 text-white" (click)="book(unit.id)">Request Booking</button>
      </article>
    </section>
  `
})
export class ResidentDashboardComponent implements OnInit {
  units: any[] = [];
  messageByUnit: Record<number, string> = {};

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getUnits().subscribe((units) => (this.units = units));
  }

  book(unitId: number): void {
    const message = this.messageByUnit[unitId] || "";
    this.api.createBooking({ unit_id: unitId, message }).subscribe(() => {
      alert("Booking request submitted");
      this.messageByUnit[unitId] = "";
    });
  }
}
