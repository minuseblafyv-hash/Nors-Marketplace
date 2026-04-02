import { Router } from "express";
import { db } from "@workspace/db";
import { supportMessagesTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";
import { SendSupportMessageBody } from "@workspace/api-zod";

const router = Router();

router.get("/sessions", async (_req, res) => {
  const messages = await db
    .select()
    .from(supportMessagesTable)
    .orderBy(desc(supportMessagesTable.createdAt));

  const sessionsMap = new Map<
    string,
    { sessionId: string; lastMessage: string; messageCount: number; hasUnread: boolean; createdAt: string }
  >();

  for (const msg of messages) {
    if (!sessionsMap.has(msg.sessionId)) {
      sessionsMap.set(msg.sessionId, {
        sessionId: msg.sessionId,
        lastMessage: msg.content,
        messageCount: 0,
        hasUnread: false,
        createdAt: msg.createdAt.toISOString(),
      });
    }
    const session = sessionsMap.get(msg.sessionId)!;
    session.messageCount++;
    if (!msg.isRead && msg.sender === "user") {
      session.hasUnread = true;
    }
  }

  res.json(Array.from(sessionsMap.values()));
});

router.get("/messages", async (req, res) => {
  const sessionId = req.query.sessionId as string;
  if (!sessionId) return res.status(400).json({ error: "sessionId required" });

  const messages = await db
    .select()
    .from(supportMessagesTable)
    .where(eq(supportMessagesTable.sessionId, sessionId))
    .orderBy(supportMessagesTable.createdAt);

  await db
    .update(supportMessagesTable)
    .set({ isRead: true })
    .where(eq(supportMessagesTable.sessionId, sessionId));

  res.json(messages);
});

router.post("/messages", async (req, res) => {
  const data = SendSupportMessageBody.parse(req.body);
  const [message] = await db
    .insert(supportMessagesTable)
    .values(data)
    .returning();
  res.status(201).json(message);
});

export default router;
