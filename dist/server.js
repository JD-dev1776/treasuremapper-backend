"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
});
app.listen(3000, () => {
    console.log('Backend running on http://localhost:3000');
});
app.get('/', (_req, res) => {
    res.send('Welcome to TreasureMapper backend!');
});
