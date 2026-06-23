import { Component } from '@angular/core';

@Component({
  selector: 'app-attorney',
  imports: [],
  templateUrl: './attorney.html',
  styleUrl: './attorney.css',
})
export class Attorney {
anttorney= [
  {
    id:1,
    image: "/team01.jpg",
    name: "Rome Doel",
    title: 'CEO & Lawyer',
    facebookLink: "",
    xLink: "",
    instragramLink: "",
    linkedinLink: ""
  },
  {
    id:2,
    image: "/team02.jpg",
    name: "Ella Doel",
    title: 'Consumer Lawyer',
    facebookLink: "",
    xLink: "",
    instragramLink: "",
    linkedinLink: ""
  },
   {
    id:3,
    image: "/team03.jpg",
    name: "Sarah Doel",
    title: 'Criminal Lawyer',
    facebookLink: "",
    xLink: "",
    instragramLink: "",
    linkedinLink: ""
  },
   {
    id:4,
    image: "/team04.jpg",
    name: "George Doel",
    title: 'Family Lawyer',
    facebookLink: "",
    xLink: "",
    instragramLink: "",
    linkedinLink: ""
  },

  

]
}
