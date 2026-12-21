require("dotenv").config();

jest.mock("../config/email", () => jest.fn().mockResolvedValue(true));

const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = require("../app");

const User = require("../models/User");
const Task = require("../models/Task");
const TaskHistory = require("../models/TaskHistory");
const Comment = require("../models/Comment");

jest.setTimeout(30000);

let adminToken;
let employeeToken;
let employee;

beforeAll(async () => {

    if (!process.env.MONGO_URI_TEST) {
        throw new Error("MONGO_URI_TEST is missing in .env");
    }

    await mongoose.connect(process.env.MONGO_URI_TEST);

});

beforeEach(async () => {

    const hashedPassword = await bcrypt.hash("Test@12345", 10);

    const admin = await User.create({
        name: "Test Admin",
        email: "testadmin@gmail.com",
        password: hashedPassword,
        role: "admin"
    });

    employee = await User.create({
        name: "Test Employee",
        email: "testemployee@gmail.com",
        password: hashedPassword,
        role: "employee"
    });

    adminToken = jwt.sign(
        {
            id: admin._id.toString(),
            role: "admin"
        },
        process.env.JWT_SECRET
    );

    employeeToken = jwt.sign(
        {
            id: employee._id.toString(),
            role: "employee"
        },
        process.env.JWT_SECRET
    );

});

afterEach(async () => {

    await Task.deleteMany({});
    await TaskHistory.deleteMany({});
    await Comment.deleteMany({});
    await User.deleteMany({});

});

afterAll(async () => {

    await mongoose.disconnect();

});

describe("Task Management API Tests", () => {

    test("Admin should create a new task", async () => {

        const response = await request(app)
            .post("/api/v1/task")
            .set("Authorization", `Bearer ${adminToken}`)
            .send({
                title: "Test Login Page",
                description: "Create login page using React",
                priority: "high",
                status: "pending",
                dueDate: "2027-01-15",
                assignedTo: employee._id.toString()
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Task Created successfully");
        expect(response.body.task.title).toBe("Test Login Page");

    });

    test("Employee should not create a new user", async () => {

        const response = await request(app)
            .post("/api/v1/users")
            .set("Authorization", `Bearer ${employeeToken}`)
            .send({
                name: "Another Employee",
                email: "another@gmail.com",
                password: "Test@12345",
                role: "employee"
            });

        expect(response.statusCode).toBe(403);

    });

    test("Task API should return 400 when required fields are missing", async () => {

        const response = await request(app)
            .post("/api/v1/task")
            .set("Authorization", `Bearer ${adminToken}`)
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Please provide all required fields");

    });

});