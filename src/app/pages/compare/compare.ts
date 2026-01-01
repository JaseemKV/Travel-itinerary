import { Component } from '@angular/core';

@Component({
  selector: 'app-compare',
  templateUrl: './compare.html',
  styleUrls: ['./compare.css'],
  standalone: true
})
export class Compare {
  packages: any[] = [];

  constructor() {
    this.packages = JSON.parse(localStorage.getItem('compare') || '[]');
  }

  backToHome() {
    window.location.href = "/";
  }
}
