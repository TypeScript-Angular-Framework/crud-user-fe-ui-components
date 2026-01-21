import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  templateUrl: './primary-button.html',
  styleUrls: ['../../../../styles/components/_buttons.scss']
})
export class PrimaryButton {
  @Input() text = '';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
}