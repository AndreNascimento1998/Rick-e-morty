import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";

import { ArrowLeftComponent } from "../icons/arrow-left/arrow-left.component";
import { ArrowRightComponent } from "../icons/arrow-right/arrow-right.component";
import {
  Character,
  PaginationInfo,
} from "../../interfaces/character.interface";
import { TranslateKey } from "../../helpers/translate-key.helper";

@Component({
  selector: "app-card-grid",
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    ArrowLeftComponent,
    ArrowRightComponent,
  ],
  template: `
    <div class="w-full">
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
      >
        <mat-card
          *ngFor="let character of items"
          class="character-card cursor-pointer hover:scale-105 transition-transform duration-300"
          (click)="onCharacterClick(character.id)"
        >
          <img
            mat-card-image
            [src]="character.image"
            [alt]="character.name"
            class="character-image"
          />
          <mat-card-content class="character-content">
            <h3 class="character-name">{{ character.name }}</h3>
            <p class="character-species">
              {{ translateSpecies(character.species) }}
            </p>
          </mat-card-content>
        </mat-card>
      </div>

      <div
        class="flex justify-center items-center gap-4 mt-8"
        *ngIf="pagination"
      >
        <button
          mat-icon-button
          class="pagination-arrow"
          [disabled]="!pagination.prev"
          (click)="onPageChange(pagination.prev!)"
        >
          <app-arrow-left></app-arrow-left>
        </button>

        <div class="flex gap-2">
          <button
            *ngFor="let page of getPaginationButtons()"
            mat-mini-fab
            [class.active-page]="page === currentPage"
            [disabled]="page === null"
            (click)="page && onPageChange(page)"
            class="page-button"
          >
            {{ page || "..." }}
          </button>
        </div>

        <button
          mat-icon-button
          class="pagination-arrow"
          [disabled]="!pagination.next"
          (click)="onPageChange(pagination.next!)"
        >
          <app-arrow-right></app-arrow-right>
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .character-card {
        background-color: rgba(255, 255, 255, 0.1) !important;
        border: 1px solid #00b5cc;
        border-radius: 12px !important;
        overflow: hidden;
      }

      .character-card:hover {
        border-color: #00ff88;
        box-shadow: 0 4px 20px rgba(0, 181, 204, 0.3);
      }

      .character-image {
        width: 100%;
        height: 280px;
        object-fit: cover;
      }

      .character-content {
        background-color: rgba(255, 255, 255, 0.9) !important;
        padding: 16px !important;
      }

      .character-name {
        font-size: 1.2rem;
        font-weight: 600;
        color: #333;
        margin: 0 0 8px 0;
        text-align: center;
      }

      .character-species {
        font-size: 1rem;
        color: #666;
        margin: 0;
        text-align: center;
      }

      .pagination-arrow {
        color: white !important;
      }

      .pagination-arrow:hover:not([disabled]) {
        color: #00ff88 !important;
      }

      .pagination-arrow[disabled] {
        color: rgba(255, 255, 255, 0.3) !important;
      }

      .page-button {
        background-color: rgba(255, 255, 255, 0.1) !important;
        color: white !important;
        border: 1px solid #00b5cc;
      }

      .page-button:hover:not([disabled]) {
        background-color: #00ff88 !important;
        color: black !important;
      }

      .page-button.active-page {
        background-color: #00b5cc !important;
        color: white !important;
      }

      .page-button[disabled] {
        background-color: transparent !important;
        color: rgba(255, 255, 255, 0.3) !important;
        border: none;
      }
    `,
  ],
})
export class CardGridComponent {
  @Input() items: Character[] = [];
  @Input() pagination: PaginationInfo | null = null;
  @Input() currentPage: number = 1;
  @Input() loading: boolean = false;

  @Output() characterClick = new EventEmitter<string>();
  @Output() pageChange = new EventEmitter<number>();

  getPaginationButtons(): (number | null)[] {
    if (!this.pagination) return [];

    const firstPage = 1;
    const lastPage = this.pagination.pages;
    const current = this.currentPage;

    const prev = current > 3 ? current - 3 : null;
    const next = current < lastPage ? current + 3 : null;

    const pages = [firstPage, prev, current, next, lastPage];

    return [
      ...new Set(pages.filter((p) => p !== null && p >= 1 && p <= lastPage)),
    ].sort((a, b) => (a as number) - (b as number));
  }

  onCharacterClick(characterId: string): void {
    this.characterClick.emit(characterId);
  }

  onPageChange(page: number): void {
    if (page && page !== this.currentPage) {
      this.pageChange.emit(page);
    }
  }

  translateSpecies(species: string): string {
    return TranslateKey[species] || species;
  }
}
