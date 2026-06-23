import { Component } from '@angular/core';

@Component({
  selector: 'app-rewards',
  imports: [],
  templateUrl: './rewards.html',
  styleUrl: './rewards.css',
})
export class Rewards {
  rewards = [
    {
      id: 1,
      heading: "Welcome to Lawe",
      subHeading: '"Dedicated to Protecting Your Rights and Pursuing Justice"',
      description: `At Lawe, we believe that every client deserves trusted legal guidance, personalized attention, and unwavering support. Our experienced team of attorneys is committed to providing practical legal solutions tailored to your unique circumstances.

With years of experience across multiple areas of law, we combine legal expertise with a client-centered approach. We take the time to understand your concerns, explain your options clearly, and develop effective strategies that align with your goals. Our commitment to integrity, professionalism, and excellence has earned the trust of individuals, families, and businesses alike.`,

      image: "/male-athlete-holding-medal.jpg"
    },
    {
      id: 2,
      heading: "Welcome to Lawe",
      subHeading: '"we always take care of clients seriously"',
      description: `At Lawe, we are committed to delivering exceptional legal services with professionalism, integrity, and dedication. Our experienced attorneys understand that every legal matter is unique, which is why we take the time to listen, understand your concerns, and develop tailored strategies that protect your interests. Whether you are facing a personal legal issue, a business dispute, or a complex litigation matter, our team is here to guide you every step of the way.`,


      image: "/business-strategy-success-target-goals.jpg"
    },
  ]
}
