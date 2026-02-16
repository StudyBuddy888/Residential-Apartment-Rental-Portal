import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ApiService } from "../core/api.service";

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="rounded bg-white p-4 shadow">
      <h1 class="mb-4 text-2xl font-semibold">Manage Towers</h1>
      <form class="mb-4 grid gap-2 md:grid-cols-3" (ngSubmit)="create()">
        <input class="rounded border p-2" [(ngModel)]="name" name="name" placeholder="Tower name" required />
        <input class="rounded border p-2" [(ngModel)]="address" name="address" placeholder="Address" required />
        <button class="rounded bg-brand-500 px-3 py-2 text-white">Add Tower</button>
      </form>
      <ul class="space-y-2">
        <li *ngFor="let tower of towers" class="rounded border p-3">
          <strong>{{ tower.name }}</strong> - {{ tower.address }}
        </li>
      </ul>
    </section>
  `
})
export class ManageTowersComponent implements OnInit {
  towers: any[] = [];
  name = "";
  address = "";

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.adminTowers().subscribe((data) => (this.towers = data));
  }

  create(): void {
    this.api.createTower({ name: this.name, address: this.address }).subscribe(() => {
      this.name = "";
      this.address = "";
      this.load();
    });
  }
}
