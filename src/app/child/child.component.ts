import { Component } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  src = interval(2000)
  id = Date.now()
  obs !: Subscription;

  ngOnInit() {
    console.log('Az alkalmazás indul: ' + this.id)
    this.obs = this.src.subscribe({
      next: () => {
        console.log('Érkezett: ' + this.id)
      }
    })
  }

  ngOnDestroy() {
    console.log('Komponens vége: ' + this.id)
    this.obs.unsubscribe();
  }
}
