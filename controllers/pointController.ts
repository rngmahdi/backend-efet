import { type Request, type Response } from "express";
import { prisma } from "../lib/prisma.js";

export const assignPoint = async (req: Request, res: Response) => {
	try {
		const { studentId, value, course } = req.body;
		const point = await prisma.point.create({
			data: { studentId, value, course },
		});
		res.status(201).json({ message: "Point assigned successfully", point });
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: "Failed to assign point" });
	}
};
