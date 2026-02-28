import { type Request, type Response } from "express";
import { prisma } from "../lib/prisma.js";

export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany();
    res.json({ students });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch students" });
  }
};

export const getStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const student = await prisma.student.findUnique({
      where: { id: parseInt(id as string) },
      include: { points: true },
    });
    if (!student) {
      res.status(404).json({ error: "Student not found" });
      return;
    }
    res.json({ student });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch student" });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
    const { name, age, email } = req.body;
    const student = await prisma.student.create({
      data: { name, age, email },
    });
    res.status(201).json({ message: "Student created successfully", student });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create student" });
  }
};

export const updateStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, age, email } = req.body;
    const student = await prisma.student.update({
      where: { id: parseInt(id as string) },
      data: { name, age, email },
    });
    res.json({ message: "Student updated successfully", student });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update student" });
  }
};
