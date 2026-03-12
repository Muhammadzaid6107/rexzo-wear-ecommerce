import express from "express";
import bcrypt from "bcryptjs";
import cors from "cors";
import { prisma } from "./prisma.js";
import upload from "./config/multer.js";
import jwt from "jsonwebtoken";

import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); //
const port = 3000;
const app = express();
let private_key = process.env.jwt_secret_key;
console.log(process.env.jwt_secret_key);
import jwtVerify from "./middleware/jwtVerify.js";
app.use(express.json());
app.use(cors());
app.use(express.urlencoded());
app.use("/uploads", express.static("uploads"));

app.post("/admin/create", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const newAdmin = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    res
      .status(201)
      .json({ message: "Admin created successfully", admin: newAdmin });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});


app.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;


  let token = jwt.sign(
    {
      email,
    },
    private_key,
    { expiresIn: "1h" },
  );

  try {
    const admin = await prisma.admin.findUnique({
      where: { email },
    });

    if (!admin) return res.status(400).json("Invalid admin credentials");

    const isMatch = bcrypt.compareSync(password, admin.password);
    if (!isMatch) return res.status(400).json("Invalid admin credentials");

    res.json({
      message: "Login Successfully",
      expiresIn: 3600,
      token,
    });
  } catch (err) {
    res.status(500).json("Server error");
    console.log(err);
  }
});
app.get("/admin", (req, res) => {
  res.json("hi");
});



app.post("/products/add", upload.single("image"), async (req, res) => {
  const { name, description, price } = req.body;

  console.log("image", req.file);

  if (!name || !price) {
    return res.status(400).json({ error: "Name, price and image required" });
  }

  const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;

  const product = await prisma.product.create({
    // Model name lowercase mein (schema ke mutabiq)
    data: {
      name,
      description,
      price: parseFloat(price),
      image: imageUrl, // Aapne imageUrl banaya toh hai par use nahi kiya
    },
  });

  res.status(201).json({
    message: "Product added successfully",
    product,
  });
});

app.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { id: "desc" },
    });

    res.json(products);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error" });
  }
});


// Delete product API
app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) }
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Delete the product
    await prisma.product.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error" });
  }
});




app.post("/order/create", async (req, res) => {
  try {
    const { customerName, email, phone, address, items } = req.body;

    if (!customerName || !phone || !address || !items || !email) {
      return res.status(400).json({ error: "All fields required" });
    }

    let total = 0;

    const orderItems = await Promise.all(
      items.map(async (item) => {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new Error("Product not found");
        }

        total += product.price * item.quantity;

        return {
          productId: item.productId,
          quantity: item.quantity,
          price: product.price,
        };
      })
    );

    const order = await prisma.order.create({
      data: {
        customerName,
        phone,
        email,
        address,
        totalAmount: total,
        items: {
          create: orderItems,
        },
      },
      include: { items: true },
    });

    res.status(201).json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});


app.get("/admin/orders", async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: { product: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Delete order by ID
app.delete("/admin/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // First, delete related order items (if using foreign key constraints)
    await prisma.orderItem.deleteMany({
      where: { orderId: parseInt(id) },
    });

    // Then delete the order
    const order = await prisma.order.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Order deleted successfully", order });
  } catch (err) {
    console.log(err);
    
    // Check if order doesn't exist
    if (err.code === 'P2025') {
      return res.status(404).json({ error: "Order not found" });
    }
    
    res.status(500).json({ error: "Server error while deleting order" });
  }
});


// Get single order by ID
app.get("/admin/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    const order = await prisma.order.findUnique({
      where: { id: parseInt(id) },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Update order status
app.patch("/admin/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { status },
    });

    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

// app.put("/admin/order/status/:id", async (req, res) => {
//   try {
//     const { status } = req.body;

//     const order = await prisma.order.update({
//       where: { id: Number(req.params.id) },
//       data: { status },
//     });

//     res.json(order);
//   } catch (err) {
//     res.status(500).json({ error: "Update failed" });
//   }
// });

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
