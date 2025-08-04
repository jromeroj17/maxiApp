# maxi app

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import uvicorn

app = FastAPI()

# Modelo de cita
class Cita(BaseModel):
    paciente_id: int
    medico: str
    centro: str
    fecha_hora: str

# Almacenamiento temporal de citas
citas_db: List[Cita] = []

@app.post("/agendar")
def agendar_cita(cita: Cita):
    # Validación básica
    for c in citas_db:
        if c.medico == cita.medico and c.fecha_hora == cita.fecha_hora:
            raise HTTPException(status_code=409, detail="La hora seleccionada ya está ocupada")

    citas_db.append(cita)
    return {"mensaje": "Cita agendada exitosamente", "cita": cita}

@app.get("/citas")
def obtener_citas():
    return citas_db

@app.delete("/cancelar/{paciente_id}")
def cancelar_cita(paciente_id: int):
    global citas_db
    citas_db = [c for c in citas_db if c.paciente_id != paciente_id]
    return {"mensaje": f"Citas del paciente {paciente_id} canceladas"}

