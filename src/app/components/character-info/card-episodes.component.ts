import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";

interface EpisodeFormatted {
  epNumber: string;
  name: string;
}

@Component({
  selector: "app-card-episodes",
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  template: `
    <mat-card class="episodes-card">
      <mat-card-header>
        <mat-card-title class="card-title">Episódios</mat-card-title>
      </mat-card-header>
      <mat-card-content class="card-content">
        <div class="episodes-list">
          <div *ngFor="let episode of episodes" class="episode-item">
            <div class="episode-info">
              <span class="episode-number">{{ episode.epNumber }}</span>
              <span class="episode-name">{{ episode.name }}</span>
            </div>
            <button
              mat-icon-button
              class="external-link-btn"
              (click)="openWikipedia(episode.name)"
            >
              <mat-icon>open_in_new</mat-icon>
            </button>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
      .episodes-card {
        background-color: rgba(255, 255, 255, 0.1) !important;
        border: 1px solid #00b5cc;
        border-radius: 12px !important;
        min-width: 400px;
        max-width: 500px;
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

      .episodes-list {
        max-height: 400px;
        overflow-y: auto;
      }

      .episode-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .episode-item:last-child {
        border-bottom: none;
      }

      .episode-info {
        display: flex;
        flex-direction: column;
        flex: 1;
      }

      .episode-number {
        color: #00b5cc;
        font-weight: 600;
        font-size: 0.9rem;
        margin-bottom: 4px;
      }

      .episode-name {
        color: white;
        font-size: 0.95rem;
        line-height: 1.4;
      }

      .external-link-btn {
        color: #00b5cc !important;
      }

      .external-link-btn:hover {
        color: #00ff88 !important;
        background-color: rgba(0, 255, 136, 0.1) !important;
      }
    `,
  ],
})
export class CardEpisodesComponent {
  @Input() episodes: EpisodeFormatted[] = [];

  private formatsEpisodes: Record<string, string> = {
    Pilot: "Pilot_(Rick_and_Morty)",
    "Edge of Tomorty: Rick, Die, Rickpeat":
      "Edge_of_Tomorty:_Rick_Die_Rickpeat",
    "Claw and Hoarder: Special Ricktim's Morty":
      "Claw_and_Hoarder:_Special_Ricktim%27s_Morty",
    "One Crew Over the Crewcoo's Morty": "One_Crew_over_the_Crewcoo%27s_Morty",
    "Star Mort: Rickturn of the Jerri": "Star_Mort_Rickturn_of_the_Jerri",
  };

  openWikipedia(episodeName: string): void {
    const formattedName = this.formatEpisodeName(episodeName);
    const wikipediaUrl = `https://en.wikipedia.org/wiki/${formattedName}`;
    window.open(wikipediaUrl, "_blank");
  }

  private formatEpisodeName(episodeName: string): string {
    if (this.formatsEpisodes[episodeName]) {
      return this.formatsEpisodes[episodeName];
    }

    return episodeName.replace(/\s+/g, "_");
  }
}
