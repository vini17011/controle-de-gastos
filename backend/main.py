from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

# 🔹 Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # libera todos os domínios (pode trocar para ["http://localhost:5173"])
    allow_credentials=True,
    allow_methods=["*"],  # libera todos os métodos (GET, POST, etc)
    allow_headers=["*"],  # libera todos os headers
)

# Modelo de gasto
class Gasto(BaseModel):
    descricao: str
    valor: float
    categoria: str

# Lista em memória
gastos: List[Gasto] = []

@app.get("/gastos")
def listar_gastos():
    return gastos

@app.post("/gastos")
def adicionar_gasto(gasto: Gasto):
    gastos.append(gasto)
    return gasto

@app.get("/total")
def calcular_total():
    total = sum(gasto.valor for gasto in gastos)
    return {"total": total}
