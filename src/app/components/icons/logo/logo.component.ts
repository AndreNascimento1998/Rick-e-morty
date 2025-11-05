import { Component } from "@angular/core";

@Component({
  selector: "app-logo",
  standalone: true,
  template: `
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
      />
      <path d="M12 2v20M2 12h20" stroke="currentColor" stroke-width="2" />
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-block;
        color: #00b5cc;
      }
      :host:hover {
        color: #00ff88;
        transform: scale(1.1);
        transition: all 0.3s ease;
      }
    `,
  ],
})
export class LogoComponent {}
