from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import router

app = FastAPI(
    title="QuickBite API",
    description="API REST para o sistema de delivery QuickBite 🍔",
    version="1.0.0",
)

# Permite chamadas do frontend (qualquer origem em desenvolvimento)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/", tags=["Health"])
def root():
    return {"message": "QuickBite API is running 🍔", "version": "1.0.0"}
