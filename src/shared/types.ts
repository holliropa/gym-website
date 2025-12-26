import type { JSX } from "react";

export enum SelectedPage {
  Home = "home",
  Benefits = "benefits",
  OurClasses = "ourclasses",
  ContactUs = "contactus",
}

export interface BenefitType {
  id: string;
  icon: JSX.Element;
  title: string;
  description: string;
}

export interface ClassType {
  id: string;
  name: string;
  description?: string;
  image: string;
}
