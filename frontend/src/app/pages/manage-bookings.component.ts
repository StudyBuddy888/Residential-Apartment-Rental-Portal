import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="rounded bg-white p-4 shadow">
      <h1 class="mb-4 text-2xl font-semibold">Manage Bookings</h1>
      <table class="w-full border text-left text-sm">
        <thead class="bg-slate-100">
          <tr>
            <th class="border p-2">Resident</th>
            <th class="border p-2">Unit</th>
            <th class="border p-2">Status</th>
            <th class="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let booking of bookings">
            <td class="border p-2">{{ booking.resident }}</td>
            <td class="border p-2">{{ booking.tower }} - {{ booking.unit_number }}</td>
            <td class="border p-2">{{ booking.status }}</td>
            <td class="border p-2 space-x-2">
              <button class="rounded bg-green-600 px-2 py-1 text-white" (click)="update(booking.id, 'approved')">Approve</button>
              <button class="rounded bg-red-600 px-2 py-1 text-white" (click)="update(booking.id, 'declined')">Decline</button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class ManageBookingsComponent implements OnInit {
  bookings: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.adminBookings().subscribe((data) => (this.bookings = data));
  }

  update(id: number, status: "approved" | "declined"): void {
    this.api.adminUpdateBooking(id, status).subscribe(() => this.load());
  }
}
