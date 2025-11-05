import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { LogoComponent } from "../icons/logo/logo.component";

@Component({
  selector: "app-top-bar",
  standalone: true,
  imports: [CommonModule, LogoComponent],
  template: `
    <div
      class="flex flex-col items-center gap-4 lg:flex-row lg:justify-between p-4 lg:py-5 lg:px-45 animation-top-bar"
    >
      <app-logo (click)="navigateToHome()" class="cursor-pointer"> </app-logo>
      <span class="text-white font-bold text-2xl font-originalSurfer">
        {{ getPageName() }}
      </span>
    </div>
  `,
  styles: [
    `
      .animation-top-bar {
        animation: fadeInTop 0.8s ease-in-out;
      }

      @keyframes fadeInTop {
        0% {
          opacity: 0;
          transform: translateY(-100px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class TopBarComponent {
  private enumNamesPage: Record<string, string> = {
    "": "Lista de Personagens",
    character: "Personagem",
  };

  constructor(private router: Router) {}

  getPageName(): string {
    const currentRoute = this.router.url.split("/")[1] || "";
    return this.enumNamesPage[currentRoute] || "Lista de Personagens";
  }

  navigateToHome(): void {
    this.router.navigate([""]);
  }
}
