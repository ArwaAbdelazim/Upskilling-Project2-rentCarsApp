import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose-us',
  templateUrl: './why-choose-us.component.html',
  styleUrls: ['./why-choose-us.component.scss']
})
export class WhyChooseUsComponent {
  features = [
    {
      title: 'Best price guaranteed',
      description: "Find a lower price? We'll refund you 100% of the difference.",
      icon: '../../assets/img/wallet.svg'
    },
    {
      title: 'Experience driver',
      description: "Don't have driver? Don’t worry, we have many experienced driver for you.",
      icon: '../../assets/img/user-tick.svg'
    },
    {
      title: '24 hour car delivery',
      description: 'Book your car anytime and we will deliver it directly to you.',
      icon: '../../assets/img/24-support.svg'
    },
    {
      title: '24/7 technical support',
      description: 'Have a question? Contact Rentcars support any time when you have problem.',
      icon: '../../assets/img/user-tick.svg'
    }
  ];
}
