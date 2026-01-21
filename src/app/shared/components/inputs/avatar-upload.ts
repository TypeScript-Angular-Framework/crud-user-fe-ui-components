import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-avatar-upload',
  standalone: true,
  imports: [],
  templateUrl: './avatar-upload.html',
  styleUrls: ['../../../../styles/components/_avatar.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => AvatarUpload),
    multi: true
  }]
})
export class AvatarUpload implements ControlValueAccessor {
  @Input() label = '';
  
  imageUrl: string | null = null;
  disabled = false;

  onChange = (_: any) => {};
  onTouched = () => {};

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      
      reader.onload = (e) => {
        this.imageUrl = e.target?.result as string;
        this.onChange(file);
      };
      
      reader.readAsDataURL(file);
    }
  }

  writeValue(value: any): void {
    if (value) {
      this.imageUrl = value;
    }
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