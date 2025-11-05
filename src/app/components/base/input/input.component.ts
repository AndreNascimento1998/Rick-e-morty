import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: "app-input",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
  template: `
    <mat-form-field class="custom-input w-full" appearance="fill">
      <mat-label>{{ label }}</mat-label>
      <input
        matInput
        [value]="value"
        (input)="onInput($event)"
        (keyup.enter)="onEnter()"
        [placeholder]="label"
      />
      <mat-icon matPrefix *ngIf="showSearchIcon">search</mat-icon>
      <button
        mat-button
        *ngIf="value && clearable"
        matSuffix
        mat-icon-button
        (click)="clear()"
      >
        <mat-icon>close</mat-icon>
      </button>
    </mat-form-field>
  `,
  styles: [
    `
      ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-icon-suffix {
        color: white !important;
      }
      ::ng-deep .mat-icon {
        color: white !important;
      }
    `,
  ],
})
export class InputComponent implements ControlValueAccessor {
  @Input() label: string = "";
  @Input() dense: boolean = false;
  @Input() clearable: boolean = true;
  @Input() showSearchIcon: boolean = false;

  @Output() enterPressed = new EventEmitter<void>();
  @Output() cleared = new EventEmitter<void>();

  value: string = "";

  private onChange = (value: string) => {};
  private onTouched = () => {};

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
  }

  onEnter(): void {
    this.enterPressed.emit();
  }

  clear(): void {
    this.value = "";
    this.onChange(this.value);
    this.cleared.emit();
  }

  writeValue(value: string): void {
    this.value = value || "";
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
