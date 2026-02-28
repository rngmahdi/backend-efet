import express, { type Request, type Response } from "express";
import { getUsers, getUser, createUser, updateUser, deleteUser } from "../controllers/userController.js";
import { getPosts, getPost, createPost, updatePost, deletePost } from "../controllers/postController.js";
import { getStudents, getStudent, createStudent, updateStudent } from "../controllers/studentController.js";
import { assignPoint } from "../controllers/pointController.js";

const route = express.Router();
route.use(express.json());
route.use(express.urlencoded({ extended: true }));

route.get("/", (req: Request, res: Response) => {
  res.send("<h1>Hello world</h1>");
});

// ── Users ──────────────────────────────────────────────────────────────────
route.get("/users", getUsers);
route.get("/user/:id", getUser);
route.post("/create-user", createUser);
route.put("/update-user/:id", updateUser);
route.delete("/delete-user/:id", deleteUser);

// ── Posts ──────────────────────────────────────────────────────────────────
route.get("/posts", getPosts);
route.get("/post/:id", getPost);
route.post("/post/create", createPost);
route.put("/post/:id", updatePost);
route.delete("/post/:id", deletePost);

// ── Students ───────────────────────────────────────────────────────────────
route.get("/students", getStudents);
route.get("/student/:id", getStudent);
route.post("/student/create", createStudent);
route.put("/student/:id", updateStudent);

// ── Points ─────────────────────────────────────────────────────────────────
route.put("/student/point/assign", assignPoint);

export default route;
