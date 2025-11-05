import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { TranslateKey } from "../../helpers/translate-key.helper";

interface Location {
  name: string;
  type: string;
  dimension: string;
}

interface Origin {
  name: string;
  type: string;
  dimension: string;
}

@Component({
  selector: "app-card-information",
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <mat-card class="info-card">
      <mat-card-header>
        <mat-card-title class="card-title">Informações</mat-card-title>
      </mat-card-header>
      <mat-card-content class="card-content">
        <div class="info-item">
          <span class="info-label">Gênero:</span>
          <span class="info-value">{{ translateValue(gender) }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Espécie:</span>
          <span class="info-value">{{ translateValue(species) }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Status:</span>
          <span class="info-value">{{ translateValue(status) }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Origem:</span>
          <span class="info-value">{{
            translateValue(origin?.name || "Desconhecido")
          }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Localização:</span>
          <span class="info-value">{{
            translateValue(location?.name || "Desconhecido")
          }}</span>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
      .info-card {
        background-color: rgba(255, 255, 255, 0.1) !important;
        border: 1px solid #00b5cc;
        border-radius: 12px !important;
        min-width: 300px;
      }

      .card-title {
        color: white !important;
        font-size: 1.5rem !important;
        font-weight: 600 !important;
        text-align: center;
      }

      .card-content {
        padding: 20px !important;
      }

      .info-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .info-item:last-child {
        border-bottom: none;
      }

      .info-label {
        color: #00b5cc;
        font-weight: 500;
        font-size: 1rem;
      }

      .info-value {
        color: white;
        font-weight: 400;
        font-size: 1rem;
        text-align: right;
        max-width: 60%;
      }
    `,
  ],
})
export class CardInformationComponent {
  @Input() gender: string = "";
  @Input() species: string = "";
  @Input() status: string = "";
  @Input() origin: Origin | null = null;
  @Input() location: Location | null = null;

  translateValue(value: string): string {
    return TranslateKey[value] || value;
  }
}
