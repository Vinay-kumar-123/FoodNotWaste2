import express from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// In-memory leftover food store
let leftoverFood = [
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

const organizations = new Map([
  [
    "ORG12345678",
    {
      name: "XYZ College Mess",
      email: "mess@college.edu",
      location: "Delhi",
    },
  ],
]);

router.post("/mark", (req, res) => {
  try {
    const { leftoverFoodId, ngoName } = req.body;

    if (!leftoverFoodId || !ngoName) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const foodItem = leftoverFood.find((f) => f.id === leftoverFoodId);

    if (!foodItem) {
      return res.status(404).json({ error: "Leftover food item not found" });
    }

    foodItem.donatedToNgo = true;
    foodItem.ngoName = ngoName;

    res.json({
      success: true,
      message: "Food marked for donation",
      item: foodItem,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/leftover", (req, res) => {
  try {
    const { organizationId, donated } = req.query;

    if (!organizationId) {
      return res.status(400).json({ error: "Organization ID required" });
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
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/add", (req, res) => {
  try {
    const { organizationId, itemName, quantity, date } = req.body;

    if (!organizationId || !itemName || !quantity) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newLeftover = {
      id: uuidv4(),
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
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/ngo", (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let donations = leftoverFood.filter((f) => f.donatedToNgo);

    if (startDate) {
      const start = new Date(startDate);
      donations = donations.filter((f) => new Date(f.date) >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      donations = donations.filter((f) => new Date(f.date) <= end);
    }

    const result = donations.map((d) => {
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
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/stats", (req, res) => {
  try {
    const donated = leftoverFood.filter((f) => f.donatedToNgo);
    const totalQuantity = donated.reduce((sum, f) => sum + f.quantity, 0);

    res.json({
      totalDonations: donated.length,
      totalQuantity,
      itemsAvailable: leftoverFood.filter((f) => !f.donatedToNgo).length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
