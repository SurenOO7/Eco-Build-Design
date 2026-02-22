import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { api } from "@shared/routes";
import { projects as projectsTable } from "@shared/schema"; // Import directly
import { z } from "zod";

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    const projects = [
      // ... (same data)
      {
        title: "Проект Бавария",
        description: "Классический семейный дом в европейском стиле с просторной гостиной и 3 спальнями.",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?auto=format&fit=crop&w=800&q=80",
        price: "2,500,000 ₽",
        area: 120,
        category: "Двухэтажный",
        featured: true,
      },
      {
        title: "Современный Коттедж",
        description: "Компактный и энергоэффективный современный дизайн, идеально подходящий для небольшой семьи.",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-2a4d9fdd4055?auto=format&fit=crop&w=800&q=80",
        price: "1,800,000 ₽",
        area: 85,
        category: "Одноэтажный",
        featured: true,
      },
      {
        title: "Скандинавская Вилла",
        description: "Просторный скандинавский дизайн с большими окнами и террасой.",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        price: "3,200,000 ₽",
        area: 150,
        category: "Двухэтажный",
        featured: true,
      },
      {
        title: "Дачный Домик",
        description: "Идеально подходит для отдыха на выходных, быстрая сборка и минимальное обслуживание.",
        imageUrl: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=80",
        price: "950,000 ₽",
        area: 45,
        category: "Одноэтажный",
        featured: false,
      }
    ];

    for (const p of projects) {
       await db.insert(projectsTable).values(p);
    }
    console.log("Database seeded with initial projects");
  }
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Seed data on startup
  seedDatabase().catch(console.error);

  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  });

  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const data = api.inquiries.create.input.parse(req.body);
      await storage.createInquiry(data);
      res.status(201).json({ success: true });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: error.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  return httpServer;
}
