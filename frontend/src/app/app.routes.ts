import { Routes } from "@angular/router";
import { LoginComponent } from "./pages/login.component";
import { RegisterComponent } from "./pages/register.component";
import { ResidentDashboardComponent } from "./pages/resident-dashboard.component";
import { MyBookingsComponent } from "./pages/bookings.component";
import { AdminDashboardComponent } from "./pages/admin-dashboard.component";
import { ManageUnitsComponent } from "./pages/manage-units.component";
import { ManageAmenitiesComponent } from "./pages/manage-amenities.component";
import { ManageBookingsComponent } from "./pages/manage-bookings.component";
import { ManageTowersComponent } from "./pages/manage-towers.component";
import { ManageTenantsComponent } from "./pages/manage-tenants.component";

export const routes: Routes = [
  { path: "", component: LoginComponent },
  { path: "register", component: RegisterComponent },
  { path: "resident", component: ResidentDashboardComponent },
  { path: "resident/bookings", component: MyBookingsComponent },
  { path: "admin", component: AdminDashboardComponent },
  { path: "admin/towers", component: ManageTowersComponent },
  { path: "admin/units", component: ManageUnitsComponent },
  { path: "admin/amenities", component: ManageAmenitiesComponent },
  { path: "admin/bookings", component: ManageBookingsComponent },
  { path: "admin/tenants", component: ManageTenantsComponent },
  { path: "**", redirectTo: "" }
];
