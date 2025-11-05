import { Routes } from "@angular/router";
import { HomePageComponent } from "./pages/home-page/home-page.component";
import { CharacterPageComponent } from "./pages/character-page/character-page.component";

export const routes: Routes = [
  {
    path: "",
    component: HomePageComponent,
  },
  {
    path: "character/:id",
    component: CharacterPageComponent,
  },
  {
    path: "**",
    redirectTo: "",
  },
];
