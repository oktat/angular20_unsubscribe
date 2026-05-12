import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChildComponent } from "./child/child.component";

@Component({
  selector: 'app-root',
  imports: [ChildComponent, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('obs');
  showChild = false;
}
