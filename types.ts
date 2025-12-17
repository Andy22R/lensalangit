export interface ShootPlan {
  conceptTitle: string;
  moodDescription: string;
  shotList: string[];
  droneManeuvers: string[];
  equipmentRecommendation: string[];
}

export interface ServicePackage {
  id: string;
  title: string;
  price: string;
  features: string[];
  icon: string;
  isPopular?: boolean;
}
