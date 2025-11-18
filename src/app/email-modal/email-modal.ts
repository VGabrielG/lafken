import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-email-modal',
  imports: [CommonModule],
  templateUrl: './email-modal.html',
  styleUrls: ['./email-modal.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmailModal {
  close = output<void>();

  onClose() {
    this.close.emit();
  }
}
