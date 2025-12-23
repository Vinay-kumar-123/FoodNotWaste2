import { RequestHandler } from "express";
import { MenuItem, DailyMenuResponse } from "@shared/api";

interface StoredMenu {
  organizationId: string;
  date: string;
  items: MenuItem[];
}

// Simple in-memory menu store (in production, use MongoDB)
const menus: StoredMenu[] = [
  {
    organizationId: "ORG12345678",
    date: new Date().toISOString().split("T")[0],
    items: [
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
      {
        id: "7",
        name: "Gulab Jamun",
        category: "dessert",
        cal: 200,
        price: 50,
      },
      {
        id: "8",
        name: "Mango Lassi",
        category: "beverage",
        cal: 150,
        price: 40,
      },
    ],
  },
];

export const getTodayMenu: RequestHandler = (req, res) => {
  const { organizationId } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  const menu =
    menus.find(
      (m) => m.organizationId === organizationId && m.date === today,
    ) || menus.find((m) => m.organizationId === organizationId);

  if (menu) {
    res.json({
      date: menu.date,
      items: menu.items,
      organizationId: menu.organizationId,
    } as DailyMenuResponse);
  } else {
    res.json({
      date: today,
      items: [],
      organizationId: organizationId as string,
    } as DailyMenuResponse);
  }
};

export const uploadMenu: RequestHandler = (req, res) => {
  const { organizationId, items, date } = req.body;

  if (!organizationId || !items || !date) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const existingMenuIndex = menus.findIndex(
    (m) => m.organizationId === organizationId && m.date === date,
  );

  if (existingMenuIndex >= 0) {
    menus[existingMenuIndex].items = items;
  } else {
    menus.push({
      organizationId,
      date,
      items,
    });
  }

  res.json({
    success: true,
    message: "Menu uploaded successfully",
    date,
    items,
    organizationId,
  });
};

export const getMenuHistory: RequestHandler = (req, res) => {
  const { organizationId, limit = "7" } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  const orgMenus = menus
    .filter((m) => m.organizationId === organizationId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, parseInt(limit as string));

  res.json(orgMenus);
};
