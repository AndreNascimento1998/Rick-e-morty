import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, Router } from "@angular/router";
import { Subject, takeUntil } from "rxjs";

import { LoadingComponent } from "../../components/base/loading/loading.component";
import { CardInformationComponent } from "../../components/character-info/card-information.component";
import { CardEpisodesComponent } from "../../components/character-info/card-episodes.component";

import { GraphqlService } from "../../services/graphql.service";
import { Character, Episodes } from "../../interfaces/character.interface";

@Component({
  selector: "app-character-page",
  standalone: true,
  imports: [
    CommonModule,
    LoadingComponent,
    CardInformationComponent,
    CardEpisodesComponent,
  ],
  template: `
    <div
      *ngIf="character"
      class="flex flex-col items-center gap-12 w-full py-12 lg:pt-0 animation-mounted-header-top"
    >
      <div class="flex flex-col items-center gap-4 px-4">
        <div class="rounded-full border-4 border-white w-70 h-70">
          <img
            [src]="character.image"
            [alt]="character.name"
            class="rounded-full border border-white w-full h-full object-cover"
            width="280"
            height="280"
          />
        </div>
        <span class="flex justify-center text-3xl gradient-text text-center">
          {{ character.name }}
        </span>
      </div>

      <div class="flex gap-20 flex-col lg:flex-row">
        <app-card-information
          [gender]="character.gender"
          [species]="character.species"
          [origin]="character.origin || null"
          [status]="character.status"
          [location]="character.location || null"
        >
        </app-card-information>

        <app-card-episodes [episodes]="getEpisodesFormatted()">
        </app-card-episodes>
      </div>
    </div>

    <div
      *ngIf="character"
      class="flex justify-center text-2xl text-white pb-12"
    >
      <div
        (click)="goBack()"
        class="hover-back-page flex justify-center items-center gap-2 cursor-pointer"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="hover-back-page"
        >
          <path
            d="M15 18L9 12L15 6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span class="hover-back-page">Voltar</span>
      </div>
    </div>

    <app-loading
      [loading]="loading"
      label="AGUARDE UM INSTANTE..."
    ></app-loading>
  `,
  styles: [
    `
      .hover-back-page:hover {
        color: #00ff88 !important;
        fill: #00ff88;
        stroke: #00ff88;
      }

      .animation-mounted-header-top {
        animation: fadeInBottom 0.8s ease-in-out;
        overflow: hidden;
      }

      @keyframes fadeInBottom {
        0% {
          opacity: 0;
          transform: translateY(300px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class CharacterPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  character: Character | null = null;
  loading: boolean = false;
  characterId: string = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private graphqlService: GraphqlService
  ) {}

  ngOnInit(): void {
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: any) => {
        this.characterId = params["id"];
        this.loadCharacter();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getEpisodesFormatted(): { epNumber: string; name: string }[] {
    if (!this.character?.episode) return [];

    return this.character.episode.map((episode: Episodes) => ({
      epNumber: episode.episode,
      name: episode.name,
    }));
  }

  private loadCharacter(): void {
    this.loading = true;

    this.graphqlService
      .getCharacterById(this.characterId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          this.character = response.character;
          this.loading = false;

          if (!this.character) {
            this.router.navigate([""]);
          }
        },
        error: (error: any) => {
          console.error("Erro ao carregar personagem:", error);
          this.loading = false;
          this.router.navigate([""]);
        },
      });
  }

  goBack(): void {
    this.router.navigate([""]);
  }
}
