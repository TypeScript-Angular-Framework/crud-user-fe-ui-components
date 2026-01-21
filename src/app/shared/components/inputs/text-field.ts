// app/shared/components/inputs/text-field.ts
import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-text-field',
  standalone: true,
  imports: [],  // ← Ya no necesitas CommonModule
  templateUrl: './text-field.html',
  styleUrls: [
    '../../../../styles/components/_inputs.scss',
    '../../../../styles/components/_forms.scss'
  ],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => TextField),
    multi: true
  }]
})
export class TextField implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'password' | 'email' = 'text';

  value = '';
  disabled = false;
  passwordVisible = false;
  currentType: string = 'text';

  get showPasswordToggle(): boolean {
    return this.type === 'password';
  }

  ngOnInit() {
    this.currentType = this.type;
  }

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
    this.currentType = this.passwordVisible ? 'text' : 'password';
  }

  onChange = (_: any) => {};
  onTouched = () => {};

  writeValue(value: string): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}