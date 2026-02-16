import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="rounded bg-white p-4 shadow">
      <h1 class="mb-4 text-2xl font-semibold">Manage Amenities</h1>
      <ul class="space-y-2">
        <li *ngFor="let amenity of amenities" class="rounded border p-3">
          <p class="font-medium">{{ amenity.name }}</p>
          <p class="text-sm text-slate-600">{{ amenity.description }}</p>
        </li>
      </ul>
    </section>
  `
})
export class ManageAmenitiesComponent implements OnInit {
  amenities: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.adminAmenities().subscribe((data) => (this.amenities = data));
  }
}
