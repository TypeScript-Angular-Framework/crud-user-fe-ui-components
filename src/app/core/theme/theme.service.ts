import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {

  setDarkTheme() {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  setLightTheme() {
    document.documentElement.removeAttribute('data-theme');
  }

  toggle() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    isDark ? this.setLightTheme() : this.setDarkTheme();
  }
}