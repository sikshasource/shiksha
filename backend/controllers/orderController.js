import Order from "../models/Order.js";

// GET all orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("project");
    res.json(orders);
  } catch (error) {
    console.log("GET ORDERS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// CREATE order
export const createOrder = async (req, res) => {
  try {
    const { amount, project } = req.body;

    const order = await Order.create({
      amount,
      project
    });

    res.json(order);
  } catch (error) {
    console.log("CREATE ORDER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// UPDATE order
export const updateOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(order);
  } catch (error) {
    console.log("UPDATE ORDER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};