import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { Subject, takeUntil } from "rxjs";

import { InputComponent } from "../../components/base/input/input.component";
import { ButtonComponent } from "../../components/base/button/button.component";
import { LoadingComponent } from "../../components/base/loading/loading.component";
import { CardGridComponent } from "../../components/card-grid/card-grid.component";

import { GraphqlService } from "../../services/graphql.service";
import { CharacterStoreService } from "../../services/character-store.service";
import {
  Character,
  PaginationInfo,
} from "../../interfaces/character.interface";

@Component({
  selector: "app-home-page",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputComponent,
    ButtonComponent,
    LoadingComponent,
    CardGridComponent,
  ],
  template: `
    <div
      class="flex flex-col gap-12 items-center justify-center w-full p-4 pb-12 lg:px-45 relative"
    >
      <div
        class="flex w-full gap-4 lg:w-full adjustment-position animation-input"
      >
        <app-input
          [(ngModel)]="searchInput"
          (enterPressed)="fetchCharacters()"
          (cleared)="onClear()"
          label="Nome do personagem"
          [dense]="true"
          [showSearchIcon]="true"
        >
        </app-input>
        <app-button (clicked)="fetchCharacters()" label="Buscar"> </app-button>
      </div>

      <app-card-grid
        *ngIf="characters.length > 0"
        [items]="characters"
        [pagination]="pagination"
        [currentPage]="currentPage"
        [loading]="loading"
        (characterClick)="onCharacterClick($event)"
        (pageChange)="onPageChange($event)"
      >
      </app-card-grid>

      <app-loading [loading]="loading" label="AGUARDE UM INSTANTE...">
      </app-loading>
    </div>
  `,
  styles: [
    `
      .adjustment-position {
        justify-content: center;
        flex-wrap: nowrap;
      }

      @media (min-width: 1024px) {
        .adjustment-position {
          justify-content: end;
        }
      }

      .animation-input {
        animation: fadeIn 0.5s ease-in-out;
        overflow: hidden !important;
      }

      @keyframes fadeIn {
        0% {
          opacity: 0;
          transform: translateY(-300px);
        }
        100% {
          opacity: 1;
          transform: translateX(0);
        }
      }
    `,
  ],
})
export class HomePageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  searchInput: string = "";
  characters: Character[] = [];
  pagination: PaginationInfo | null = null;
  currentPage: number = 1;
  loading: boolean = false;

  constructor(
    private graphqlService: GraphqlService,
    private characterStore: CharacterStoreService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentPage = this.characterStore.getCurrentPage();
    this.searchInput = this.characterStore.getSearchTerm();
    this.fetchCharacters();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  fetchCharacters(): void {
    this.loading = true;
    this.characterStore.setLoading(true);

    this.graphqlService
      .getCharacters(this.currentPage, this.searchInput)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          this.characters = response.characters.results;
          this.pagination = response.characters.info;
          this.characterStore.setCharacters(this.characters);
          this.characterStore.setSearchTerm(this.searchInput);
          this.characterStore.setCurrentPage(this.currentPage);
          this.loading = false;
          this.characterStore.setLoading(false);
        },
        error: (error: any) => {
          console.error("Erro ao buscar personagens:", error);
          this.loading = false;
          this.characterStore.setLoading(false);
        },
      });
  }

  onCharacterClick(characterId: string): void {
    this.router.navigate(["/character", characterId]);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.fetchCharacters();
  }

  onClear(): void {
    this.searchInput = "";
    this.currentPage = 1;
    this.fetchCharacters();
  }
}
