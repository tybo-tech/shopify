import { Component, Input, OnInit } from '@angular/core';
import { SectionInput } from 'src/sections';
import { ISection, ISlide } from 'src/utils.models';

@Component({
    selector: 'app-hero-slider',
    templateUrl: './hero-slider.component.html',
    styleUrls: ['./hero-slider.component.scss'],
    standalone: false
})
export class HeroSliderComponent implements OnInit {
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
}
