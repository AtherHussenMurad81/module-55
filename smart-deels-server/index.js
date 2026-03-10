const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();

const port = process.env.PORT || 3500;

//  moddle ware
const uri =
  "mongodb+srv://smartDbUser:lExbYGyNZzZcIDWq@cluster0.dfrdec8.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Smart server is running");
});

async function run() {
  try {
    await client.connect();
    const db = client.db("smart_db");
    const productsCollection = db.collection("products");
    const bitsCollection = db.collection("smartBits");
    const usersCollection = db.collection("users");

    app.post("/users", async (req, res) => {
      const newUser = req.body;
      const email = req.body.email;
      const quary = { email: email };

      const exitstingUser = await usersCollection.findOne(quary);

      if (exitstingUser) {
        res.send({ message: "User already exist. dont need to insert again" });
      } else {
        const result = await usersCollection.insertOne(newUser);
        res.send(result);
      }
    });

    app.get("/products", async (req, res) => {
      console.log(req.query);
      const email = req.query.email;
      const quary = {};
      if (email) {
        quary.email = email;
      }
      const cursor = productsCollection.find(quary);

      const result = await cursor.toArray();

      res.send(result);
    });

    app.get("/products/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const result = await productsCollection.findOne(quary);
      res.send(result);
    });

    app.post("/products", async (req, res) => {
      const newProducts = req.body;

      const result = await productsCollection.insertOne(newProducts);

      res.send(result);
    });

    app.delete("/products/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const result = await productsCollection.deleteOne(quary);
      res.send(result);
    });

    app.patch("/products/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const updatedProduct = req.body;

      const update = {
        $set: {
          name: updatedProduct.name,
          price: updatedProduct.price,
        },
      };
      const result = await productsCollection.updateOne(quary, update);
      res.send(result);
    });

    // bits related API

    app.get("/bids", async (req, res) => {
      const email = req.query.email;
      console.log(email);
      const quary = {};
      if (email) {
        quary.buyer_email = email;
      }

      const cursor = bitsCollection.find(quary);
      console.log(cursor);

      const result = await cursor.toArray();

      res.send(result);
    });

    app.post("/bids", async (req, res) => {
      const newProduct = req.body;

      const result = await productsCollection.insertOne(newProduct);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`smart server is running on port, ${port}`);
});

// .......................

// client
//   .connect()
//   .then(() => {
//     app.listen(port, () => {
//       console.log(`Smart server is running on port ${port}`);
//     });
//   })
//   .catch(console.dir);
