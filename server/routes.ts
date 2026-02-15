import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { storage } from "./storage";
import { insertDocumentSchema } from "@shared/schema";
import multer from "multer";
import { z } from "zod";
import fs from "fs";
import path from "path";
// We need to use a dynamic import for pdf-parse if it causes issues, or just require it.
// Ideally use `import pdf from 'pdf-parse';` but types might be missing.
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.OPENROUTER_API_KEY ? "https://openrouter.ai/api/v1" : process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  defaultHeaders: {
    "HTTP-Referer": "https://replit.com",
    "X-Title": "StudyAI",
  },
});

// Setup multer for file uploads
const upload = multer({
  storage: multer.diskStorage({
    destination: "./uploads",
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Ensure uploads directory exists
if (!fs.existsSync("./uploads")) {
  fs.mkdirSync("./uploads");
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Auth Setup
  await setupAuth(app);
  registerAuthRoutes(app);

  // Protected Routes Middleware
  const requireAuth = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };

  // --- Documents API ---

  // List documents
  app.get("/api/documents", requireAuth, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const docs = await storage.getDocuments(userId);
    res.json(docs);
  });

  // Upload document
  app.post("/api/documents", requireAuth, upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const userId = (req.user as any).claims.sub;
      const fileUrl = `/uploads/${req.file.filename}`; // In a real app, upload to S3. Here we serve from local.
      
      // Extract text from PDF
      let textContent = "";
      try {
        const pdfParse = await import("pdf-parse");
        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdfParse.default(dataBuffer);
        textContent = data.text;
      } catch (err) {
        console.error("Failed to parse PDF:", err);
        // Continue without text content if parsing fails, or fail?
        // Let's continue but warn.
      }

      const docData = {
        userId,
        title: req.body.title || req.file.originalname,
        fileUrl: fileUrl,
        textContent: textContent,
      };

      const newDoc = await storage.createDocument(docData);
      res.status(201).json(newDoc);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to upload document" });
    }
  });

  // Get document
  app.get("/api/documents/:id", requireAuth, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const doc = await storage.getDocument(Number(req.params.id));
    
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    
    if (doc.userId !== userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(doc);
  });

  // Delete document
  app.delete("/api/documents/:id", requireAuth, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const doc = await storage.getDocument(Number(req.params.id));
    
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    
    if (doc.userId !== userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // Delete file from disk
    const filePath = path.join(".", doc.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await storage.deleteDocument(doc.id);
    res.sendStatus(204);
  });

  // Serve uploaded files statically (simple solution for local dev)
  // Secure this in production! For now, we rely on obscure filenames and auth checks on API, 
  // but static serving usually bypasses auth middleware unless configured carefully.
  // We'll leave it public for this MVP or add a middleware if we serve via a route.
  // Better: Serve via a route that checks auth.
  app.get("/uploads/:filename", requireAuth, (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, "..", "uploads", filename); // Adjust path relative to server/routes.ts
    // Safe path check needed ideally
    if (fs.existsSync(filePath)) {
      res.sendFile(path.resolve(filePath));
    } else {
      res.status(404).send("File not found");
    }
  });


  // --- Chat / AI Assistant API ---

  // Chat with Document (RAG-lite)
  app.post("/api/documents/:id/chat", requireAuth, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const docId = Number(req.params.id);
    const { message } = req.body;

    const doc = await storage.getDocument(docId);
    if (!doc || doc.userId !== userId) {
      return res.status(404).json({ message: "Document not found" });
    }

    // Simple RAG: Pass whole text context (truncating if too large)
    // A real system would use embeddings and vector search.
    const MAX_CONTEXT_LENGTH = 20000; // Characters
    const context = doc.textContent?.slice(0, MAX_CONTEXT_LENGTH) || "";

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5.1", // or gpt-4o
        messages: [
          { 
            role: "system", 
            content: `You are a helpful study assistant. Answer the user's question based on the following document content:\n\n${context}\n\nIf the answer is not in the document, say so.` 
          },
          { role: "user", content: message }
        ],
      });

      res.json({ response: response.choices[0].message.content });
    } catch (err) {
      console.error("AI Error:", err);
      res.status(500).json({ message: "Failed to generate response" });
    }
  });

  return httpServer;
}
