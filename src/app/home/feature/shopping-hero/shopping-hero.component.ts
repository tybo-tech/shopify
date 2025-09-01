import { Component, Input, OnInit } from '@angular/core';
import { IGellery, ISection, ISlide } from 'src/utils.models';

@Component({
    selector: 'app-shopping-hero',
    templateUrl: './shopping-hero.component.html',
    styleUrls: ['./shopping-hero.component.scss'],
    standalone: false
})
export class ShoppingHeroComponent implements OnInit {
moveSlider(arg0: string) {
throw new Error('Method not implemented.');
}
  @Input() section?: ISection;
  slides: ISlide[] = [];
  ngOnInit(): void {
    if (this.section) {
      this.slides = this.section?.settings['slides']?.value || [];
      this.slides && this.slides.length && this.startSlider();
    }
  }

  currentIndex = 0;
  intervalId: any;

  constructor() {}

  startSlider(): void {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 7000); // Switch slide every 5 seconds
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.resetTimer();
  }

  prevSlide(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.resetTimer();
  }

  resetTimer(): void {
    clearInterval(this.intervalId);
    this.startSlider();
  }

  get value() {
    return this.section?.settings['image-links']['value'];
  }

  get slider(): IGellery[] {
    return this.value?.slider || [];
  }
  get slider2(): IGellery[] {
    return this.value?.slider2 || [];
  }
}
