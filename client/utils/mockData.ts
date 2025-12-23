export interface MenuItem {
  id: string;
  name: string;
  category: "veg" | "non-veg" | "beverage" | "dessert";
  cal: number;
  price: number;
}

export interface DailyMenu {
  date: string;
  items: MenuItem[];
}

export interface StudentOrder {
  id: string;
  studentId: string;
  studentName: string;
  itemId: string;
  itemName: string;
  action: "eat" | "skip";
  date: string;
}

export interface ConsumptionStats {
  totalOrders: number;
  totalFoodEaten: number;
  totalFoodSkipped: number;
  wastePercentage: number;
  totalPayment: number;
}

export interface LeftoverFood {
  id: string;
  itemName: string;
  quantity: number;
  date: string;
  donatedToNgo: boolean;
  ngoName?: string;
}

export const mockMenuItems: MenuItem[] = [
  {
    id: "1",
    name: "Butter Chicken",
    category: "non-veg",
    cal: 280,
    price: 120,
  },
  { id: "2", name: "Paneer Tikka", category: "veg", cal: 200, price: 100 },
  { id: "3", name: "Dal Makhani", category: "veg", cal: 150, price: 80 },
  { id: "4", name: "Biryani", category: "non-veg", cal: 350, price: 130 },
  { id: "5", name: "Aloo Gobi", category: "veg", cal: 120, price: 70 },
  { id: "6", name: "Raita", category: "veg", cal: 80, price: 30 },
  { id: "7", name: "Gulab Jamun", category: "dessert", cal: 200, price: 50 },
  { id: "8", name: "Mango Lassi", category: "beverage", cal: 150, price: 40 },
  { id: "9", name: "Tandoori Roti", category: "veg", cal: 100, price: 10 },
  { id: "10", name: "Rice", category: "veg", cal: 130, price: 20 },
];

export const mockStudentOrders: StudentOrder[] = [
  {
    id: "o1",
    studentId: "STU001",
    studentName: "Rajesh Kumar",
    itemId: "1",
    itemName: "Butter Chicken",
    action: "eat",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "o2",
    studentId: "STU002",
    studentName: "Priya Singh",
    itemId: "2",
    itemName: "Paneer Tikka",
    action: "eat",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "o3",
    studentId: "STU003",
    studentName: "Amit Patel",
    itemId: "3",
    itemName: "Dal Makhani",
    action: "skip",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "o4",
    studentId: "STU001",
    studentName: "Rajesh Kumar",
    itemId: "4",
    itemName: "Biryani",
    action: "eat",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "o5",
    studentId: "STU002",
    studentName: "Priya Singh",
    itemId: "5",
    itemName: "Aloo Gobi",
    action: "skip",
    date: new Date().toISOString().split("T")[0],
  },
];

export const mockLeftoverFood: LeftoverFood[] = [
  {
    id: "l1",
    itemName: "Paneer Tikka",
    quantity: 5,
    date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    donatedToNgo: true,
    ngoName: "Food for All Foundation",
  },
  {
    id: "l2",
    itemName: "Dal Makhani",
    quantity: 3,
    date: new Date(Date.now() - 172800000).toISOString().split("T")[0],
    donatedToNgo: true,
    ngoName: "Hunger Relief NGO",
  },
  {
    id: "l3",
    itemName: "Butter Chicken",
    quantity: 2,
    date: new Date().toISOString().split("T")[0],
    donatedToNgo: false,
  },
];

export const mockAiInsights = [
  "Paneer Tikka is the most popular dish among students - 92% acceptance rate",
  "Dal Makhani has 35% skip rate - consider reducing portions",
  "Students prefer non-veg dishes in lunch (70% vs 45% for dinner)",
  "Thursday has 40% higher food waste - try special themed meals",
  "Peak demand is 12:30 PM - 1:30 PM for lunch orders",
];

export const mockConsumptionStats: ConsumptionStats = {
  totalOrders: 450,
  totalFoodEaten: 420,
  totalFoodSkipped: 30,
  wastePercentage: 6.67,
  totalPayment: 45000,
};

export const mockMealSuggestions = [
  "Based on your past preferences, you might like Tandoori Chicken",
  "Try Paneer Tikka - 92% of students loved it this week",
  "Aloo Gobi is lighter and healthier - perfect for a balanced meal",
  "Dal Makhani is rich in protein - good for muscle recovery",
];

export const generateDailyMenu = (date: string): DailyMenu => {
  return {
    date,
    items: mockMenuItems.slice(0, 8),
  };
};

export const getTodayMenu = (): DailyMenu => {
  const today = new Date().toISOString().split("T")[0];
  return generateDailyMenu(today);
};
