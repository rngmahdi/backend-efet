import { type Request, type Response } from "express";
import { prisma } from "../lib/prisma.js";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    res.json({ users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id as string) },
    });
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password
      },
    });
    res.json({ message: "user created successfully", user });
  } catch (error) {
    console.log(error);
    res.json({ message: "user not created", error });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: {
        id: parseInt(id as string),
      },
    });
    res.json({ message: "user deleted successfully" });
  } catch (error) {
    console.log(error);
    res.json({ message: "user not deleted", error });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;
    const user = await prisma.user.update({
      where: {
        id: parseInt(id as string),
      },
      data: {
        name,
        email,
        password
      },
    });
    res.json({ message: "user updated successfully", user });
  } catch (error) {
    console.log(error);
    res.json({ message: "user not updated", error });
  }
};
