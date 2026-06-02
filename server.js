import "dotenv/config";
import express from 'express';
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/users', async (req, res) => {
    // const user = await prisma.user.findMany();
    // const user = await prisma.user.findUnique({ where: { id: 2 } });
    // const user = await prisma.user.findMany({ where: { name: { in: ["Zeesu", "Pragati"], }, }, });
    res.json(user);
});

app.put('/user', async (req, res) => {
    // const updatedUser = await prisma.user.update({
    //     where: {
    //         email: "koko@gmail.dom"
    //     },
    //     data: {
    //         name: "shinu"
    //     }
    // }) // hit by postman.
    res.json(updatedUser);
})

app.delete('/user', async (req, res) => {
    const deletedUser = await prisma.user.delete({ where: { email: "loli@gmail.com" }, }) 
    // hit by terminal like this: curl -X DELETE http://localhost:3000/user.
    res.json(deletedUser);
})

app.listen(PORT, () => {
    console.log(`\nServer is running at http://localhost:${PORT}\n`);
});