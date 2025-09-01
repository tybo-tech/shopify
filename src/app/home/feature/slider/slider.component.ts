import { Component, Input, OnInit } from '@angular/core';
import { IGellery } from 'src/utils.models';

@Component({
    selector: 'app-slider',
    templateUrl: './slider.component.html',
    styleUrls: ['./slider.component.scss'],
    standalone: false
})
export class SliderComponent implements OnInit {
  @Input() slides: IGellery[] = [];
  slider?: IGellery;
  intervalId: any; // Variable to store interval ID

  ngOnInit(): void {
    if (this.slides.length > 0) {
      this.slider = this.slides[0];
    }

    this.setupInterval();
  }

  setupInterval() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    const currentIndex = this.slides.indexOf(this.slider as IGellery);
    let nextIndex = (currentIndex + 1) % this.slides.length;
    this.slider = undefined;
    this.slider = this.slides[nextIndex];
    this.resetInterval();
  }

  prevSlide() {
    const currentIndex = this.slides.indexOf(this.slider as IGellery);
    const prevIndex =
      (currentIndex - 1 + this.slides.length) % this.slides.length;
    this.slider = undefined;
    this.slider = this.slides[prevIndex];
    this.resetInterval();
    this.resetInterval();
  }

  resetInterval() {
    clearInterval(this.intervalId); // Clear the existing interval
    this.setupInterval(); // Set up a new interval
  }
}
