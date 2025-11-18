import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tinajas',
  imports: [CommonModule],
  templateUrl: './tinajas.html',
  styleUrl: './tinajas.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Tinajas {
  isModalOpen = signal(false);
  isRulesModalOpen = signal(false);

  openModal() {
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  openRulesModal() {
    this.isRulesModalOpen.set(true);
  }

  closeRulesModal() {
    this.isRulesModalOpen.set(false);
  }
}
