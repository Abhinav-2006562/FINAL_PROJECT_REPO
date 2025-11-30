require('dotenv').config();
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 8000;

// Allow all origins for CORS
app.use(cors()); // This allows all origins

app.use(bodyParser.json());

const uri = process.env.CONNECTION_STRING;

async function insertData(formData) {
    const client = new MongoClient(uri);
    await client.connect();
    const dbName = "book_store";
    const collectionName = "books_data";
    const database = client.db(dbName);
    const collection = database.collection(collectionName);

    try {
        const insertOneResult = await collection.insertOne(formData);
        console.log(`${insertOneResult.insertedCount} document successfully inserted.\n`);
        return { message: "Form data successfully inserted." };
    } catch (err) {
        console.error(`Something went wrong trying to insert the document: ${err}\n`);
        return { error: "Failed to insert document." };
    } finally {
        await client.close();
    }
}

// API endpoint for form submission
app.post('/api/submit', async (req, res) => {
    const formData = { ...req.body, checked: false }; // Set checked to false by default
    const result = await insertData(formData);
    if (result.error) {
        res.status(500).json({ message: "Failed to submit form" });
    } else {
        res.status(200).json({ message: "Form submitted successfully, View More Courses in Courses Section..." });
    }
});

// Function to retrieve all books from the database
async function getData() {
    const client = new MongoClient(uri);
    await client.connect();
    const dbName = "book_store";
    const collectionName = "books_data";
    const database = client.db(dbName);
    const collection = database.collection(collectionName);

    try {
        const data = await collection.find({}).toArray(); // fetch all documents
        console.log(`${data.length} books found.\n`);
        return data;
    } catch (err) {
        console.error(`Something went wrong trying to retrieve the books: ${err}\n`);
        return { error: "Failed to retrieve books." };
    } finally {
        await client.close();
    }
}

// API endpoint to fetch all books
app.get('/api/data', async (req, res) => {
    const result = await getData();
    if (result.error) {
        res.status(500).json({ message: "Failed to retrieve data" });
    } else {
        res.status(200).json(result); // Send the retrieved books to the client
    }
});


// Function to update the checked status
async function updateCheckedStatus(id) {
    const client = new MongoClient(uri);
    await client.connect();
    const dbName = "MadhuTechSkills";
    const collectionName = "formData";
    const database = client.db(dbName);
    const collection = database.collection(collectionName);

    try {
        const updateResult = await collection.updateOne(
            { _id: new ObjectId(id) },
            { $set: { checked: true } }
        );
        console.log(`${updateResult.modifiedCount} document(s) updated.`);
        return { message: "Checked status updated successfully." };
    } catch (err) {
        console.error(`Something went wrong trying to update the document: ${err}\n`);
        return { error: "Failed to update checked status." };
    } finally {
        await client.close();
    }
}

// API endpoint to update the checked status
app.put('/api/updateChecked', async (req, res) => {
    const { id } = req.body; // Expecting the id to be passed in the body
    const result = await updateCheckedStatus(id);
    if (result.error) {
        res.status(500).json({ message: "Failed to update checked status" });
    } else {
        res.status(200).json(result);
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


// require("dotenv").config();
// const express = require("express");
// const { MongoClient, ObjectId } = require("mongodb");
// const cors = require("cors");

// const app = express();
// const port = process.env.PORT || 8000;

// // ---------- FIX CORS ERROR ----------
// app.use(
//     cors({
//         origin: ["http://localhost:5173", "https://your-frontend-domain.com"],
//         methods: "GET,POST,PUT,DELETE",
//         allowedHeaders: "Content-Type",
//     })
// );

// // Body parser
// app.use(express.json());

// const uri = process.env.CONNECTION_STRING;

// // Database variables (KEEP CONSISTENT)
// const DB_NAME = "MadhuTechSkills";
// const FORM_COLLECTION = "formData";

// // ---------- INSERT DATA ----------
// async function insertData(formData) {
//     const client = new MongoClient(uri);

//     try {
//         await client.connect();
//         const db = client.db(DB_NAME);
//         const collection = db.collection(FORM_COLLECTION);

//         await collection.insertOne(formData);
//         return { message: "Inserted" };
//     } catch (err) {
//         console.error(err);
//         return { error: "Insert failed" };
//     } finally {
//         await client.close();
//     }
// }

// app.post("/api/submit", async (req, res) => {
//     const formData = { ...req.body, checked: false };
//     const result = await insertData(formData);

//     if (result.error) {
//         return res.status(500).json({ message: "Failed to submit form" });
//     }

//     res.status(200).json({ message: "Form submitted successfully" });
// });

// // ---------- GET DATA ----------
// async function getData() {
//     const client = new MongoClient(uri);

//     try {
//         await client.connect();
//         const db = client.db(DB_NAME);
//         const collection = db.collection(FORM_COLLECTION);

//         return await collection.find({ checked: false }).toArray();
//     } catch (err) {
//         console.error(err);
//         return { error: "Fetch failed" };
//     } finally {
//         await client.close();
//     }
// }

// app.get("/api/data", async (req, res) => {
//     const result = await getData();
//     if (result.error) return res.status(500).json(result);
//     res.status(200).json(result);
// });

// // ---------- UPDATE STATUS ----------
// async function updateCheckedStatus(id) {
//     const client = new MongoClient(uri);

//     try {
//         await client.connect();
//         const db = client.db(DB_NAME);
//         const collection = db.collection(FORM_COLLECTION);

//         await collection.updateOne(
//             { _id: new ObjectId(id) },
//             { $set: { checked: true } }
//         );

//         return { message: "Updated" };
//     } catch (err) {
//         console.error(err);
//         return { error: "Update failed" };
//     } finally {
//         await client.close();
//     }
// }

// app.put("/api/updateChecked", async (req, res) => {
//     const { id } = req.body;
//     const result = await updateCheckedStatus(id);

//     if (result.error) return res.status(500).json(result);
//     res.status(200).json(result);
// });

// app.listen(port, () => {
//     console.log(`Server running on port ${port}`);
// });
