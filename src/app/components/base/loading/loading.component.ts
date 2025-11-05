import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

@Component({
  selector: "app-loading",
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  template: `
    <div *ngIf="loading" class="loading-overlay">
      <div class="loading-content">
        <mat-spinner diameter="60" color="primary"></mat-spinner>
        <p class="loading-text">{{ label }}</p>
      </div>
    </div>
  `,
  styles: [
    `
      .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(4, 12, 42, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
      }

      .loading-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .loading-text {
        color: white;
        font-size: 1.2rem;
        font-weight: 500;
        margin: 0;
        text-align: center;
      }
    `,
  ],
})
export class LoadingComponent {
  @Input() loading: boolean = false;
  @Input() label: string = "Carregando...";
}
