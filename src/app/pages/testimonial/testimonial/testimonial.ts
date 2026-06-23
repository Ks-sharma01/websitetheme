import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonial',
  imports: [],
  templateUrl: './testimonial.html',
  styleUrl: './testimonial.css',
})
export class Testimonial {
testimonials = [
  {
    name: 'John Doel',
    role: 'Businessman',
    image: '/team-img1.jpg',
    description: "I was facing a complex business dispute that threatened both my company's reputation and financial stability. The legal team handled every aspect of my case with professionalism, expertise, and dedication."
  },
  {
    name: 'Raisa Doel',
    role: 'House Keeper',
    image: '/team-img2.jpg',
    description: "Their dedication and attention to detail made a significant difference in my case. They were always available to answer my questions and ensured that I understood my rights and options. Thanks to their expertise and commitment, the matter was resolved smoothly and successfully."
  },
  {
    name: 'Josh Doel',
    role: 'Contractor',
    image: 'team-img3.jpg',
    description: "As a contractor, dealing with contract disputes and legal paperwork can be overwhelming. When I encountered a disagreement that threatened an important project, the legal team stepped in with professionalism and expertise. They carefully reviewed every detail, explained my options clearly, and developed a strategy that protected my interests."
  },
  {
    name: 'Sasha Doel',
    role: 'Freelance',
    image: 'team-img4.jpg',
    description: "As a freelancer, protecting my work, contracts, and business relationships is essential. When I faced a challenging contractual dispute with a client, the legal team provided exceptional support and guidance. They carefully reviewed my case, explained the legal implications in simple terms, and helped me make informed decisions with confidence."
  }
];
}
