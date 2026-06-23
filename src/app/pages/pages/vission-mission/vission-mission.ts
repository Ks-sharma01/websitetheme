import { Component } from '@angular/core';

@Component({
  selector: 'app-vission-mission',
  imports: [],
  templateUrl: './vission-mission.html',
  styleUrl: './vission-mission.css',
})
export class VissionMission {
 vission_mission = [
    {
      id: 1,
      heading: "Welcome to Lawe",
      subHeading: '"we always take care of clients seriously"',
      description: `Our mission is to provide high-quality legal services tailored to the unique needs of every client. We are committed to protecting our clients' rights, offering practical legal solutions, and pursuing justice with determination and professionalism.

By combining legal expertise with a client-focused approach, we work tirelessly to achieve the best possible outcomes while maintaining the highest ethical standards. We believe in clear communication, personalized attention, and unwavering support throughout every stage of the legal process.`,
      image: "/vision-mission-inspiration-word.jpg"
    },
    {
      id: 2,
      heading: "Welcome to Lawe",
      subHeading: '"we always take care of clients seriously"',
      description: `At Lawe, our vision is to be a trusted and respected law firm recognized for delivering exceptional legal services and achieving meaningful results for our clients. We strive to create a future where individuals, families, and businesses have access to reliable legal guidance and strong representation whenever they need it.

Through innovation, professionalism, and a commitment to excellence, we aim to set new standards in the legal profession while building lasting relationships based on trust, transparency, and integrity.`,
      image: "/vision-mission-planning-aspirations-process-concept.jpg"
    },
  ]
}
