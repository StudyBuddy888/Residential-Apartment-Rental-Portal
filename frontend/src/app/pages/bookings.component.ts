import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="rounded bg-white p-4 shadow">
      <h1 class="mb-4 text-2xl font-semibold">My Booking Requests</h1>
      <div class="overflow-x-auto">
        <table class="w-full border text-left text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="border p-2">Unit</th>
              <th class="border p-2">Tower</th>
              <th class="border p-2">Status</th>
              <th class="border p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let booking of bookings">
              <td class="border p-2">{{ booking.unit_number }}</td>
              <td class="border p-2">{{ booking.tower }}</td>
              <td class="border p-2">{{ booking.status }}</td>
              <td class="border p-2">{{ booking.created_at | date: 'medium' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class MyBookingsComponent implements OnInit {
  bookings: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.myBookings().subscribe((data) => (this.bookings = data));
  }
}
