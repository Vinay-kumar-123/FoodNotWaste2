import { RequestHandler } from "express";
import { LeftoverFood, DonationResponse } from "@shared/api";

// Simple in-memory leftover food store (in production, use MongoDB)
const leftoverFood: LeftoverFood[] = [
  {
    id: "l1",
    itemName: "Paneer Tikka",
    quantity: 5,
    date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    organizationId: "ORG12345678",
    donatedToNgo: true,
    ngoName: "Food for All Foundation",
  },
  {
    id: "l2",
    itemName: "Dal Makhani",
    quantity: 3,
    date: new Date(Date.now() - 172800000).toISOString().split("T")[0],
    organizationId: "ORG12345678",
    donatedToNgo: true,
    ngoName: "Hunger Relief NGO",
  },
  {
    id: "l3",
    itemName: "Butter Chicken",
    quantity: 2,
    date: new Date().toISOString().split("T")[0],
    organizationId: "ORG12345678",
    donatedToNgo: false,
  },
];

const organizations: Map<
  string,
  { name: string; email: string; location: string }
> = new Map([
  [
    "ORG12345678",
    {
      name: "XYZ College Mess",
      email: "mess@college.edu",
      location: "Delhi",
    },
  ],
]);

export const markForDonation: RequestHandler = (req, res) => {
  const { leftoverFoodId, ngoName } = req.body;

  if (!leftoverFoodId || !ngoName) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const foodItem = leftoverFood.find((f) => f.id === leftoverFoodId);

  if (!foodItem) {
    res.status(404).json({ error: "Leftover food item not found" });
    return;
  }

  foodItem.donatedToNgo = true;
  foodItem.ngoName = ngoName;

  res.json({
    success: true,
    message: "Food marked for donation",
    item: foodItem,
  });
};

export const getLeftoverFood: RequestHandler = (req, res) => {
  const { organizationId, donated } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  let filtered = leftoverFood.filter(
    (f) => f.organizationId === organizationId,
  );

  if (donated === "true") {
    filtered = filtered.filter((f) => f.donatedToNgo);
  } else if (donated === "false") {
    filtered = filtered.filter((f) => !f.donatedToNgo);
  }

  res.json(filtered);
};

export const addLeftoverFood: RequestHandler = (req, res) => {
  const { organizationId, itemName, quantity, date } = req.body;

  if (!organizationId || !itemName || !quantity) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const newLeftover: LeftoverFood = {
    id: `leftover${Date.now()}`,
    itemName,
    quantity,
    date: date || new Date().toISOString().split("T")[0],
    organizationId,
    donatedToNgo: false,
  };

  leftoverFood.push(newLeftover);

  res.status(201).json({
    success: true,
    message: "Leftover food recorded",
    item: newLeftover,
  });
};

export const getNgoDonations: RequestHandler = (req, res) => {
  const { startDate, endDate } = req.query;

  let donations = leftoverFood.filter((f) => f.donatedToNgo);

  if (startDate) {
    const start = new Date(startDate as string);
    donations = donations.filter((f) => new Date(f.date) >= start);
  }

  if (endDate) {
    const end = new Date(endDate as string);
    donations = donations.filter((f) => new Date(f.date) <= end);
  }

  const result: DonationResponse[] = donations.map((d) => {
    const org = organizations.get(d.organizationId) || {
      name: "Unknown Organization",
      email: "unknown@email.com",
      location: "Unknown",
    };

    return {
      id: d.id,
      itemName: d.itemName,
      quantity: d.quantity,
      organizationName: org.name,
      date: d.date,
      ngoName: d.ngoName,
    };
  });

  res.json(result);
};

export const getDonationStats: RequestHandler = (req, res) => {
  const donated = leftoverFood.filter((f) => f.donatedToNgo);
  const totalQuantity = donated.reduce((sum, f) => sum + f.quantity, 0);

  res.json({
    totalDonations: donated.length,
    totalQuantity,
    itemsAvailable: leftoverFood.filter((f) => !f.donatedToNgo).length,
  });
};
