import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  testimonials = [
    {
      name: 'Charlie Johnson',
      location: 'From New York, US',
      rating: '5.0',
      quote: 'I feel very secure when using caretall’s services. Your customer care team is very enthusiastic and the driver is always on time.',
      image: '../../assets/img/person1.jpg'
    },
    {
      name: 'Sophia Lee',
      location: 'From San Francisco, US',
      rating: '5.0',
      quote: 'I booked a car and it arrived at my doorstep in 20 minutes. Amazing service, super smooth!',
      image: '../../assets/img/person3.jpg'
    },
    {
      name: 'Michael Brown',
      location: 'From Dallas, US',
      rating: '4.9',
      quote: 'Best car rental experience ever. Reliable, fast and very friendly drivers.',
      image: '../../assets/img/person2.jpg'
    }
  ];
}
