from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime
import uuid

from models import Item, Order, OrderCreate
from database import MENU, ORDERS, VALID_STATUSES

router = APIRouter()


# ------------------------------------------------------------------
# CARDÁPIO
# ------------------------------------------------------------------

@router.get("/menu", response_model=List[Item], tags=["Cardápio"])
def get_menu():
    """Retorna todos os itens do cardápio."""
    return MENU


@router.get("/menu/{category}", response_model=List[Item], tags=["Cardápio"])
def get_menu_by_category(category: str):
    """Retorna itens filtrados por categoria."""
    items = [item for item in MENU if item.category.lower() == category.lower()]
    if not items:
        raise HTTPException(status_code=404, detail="Categoria não encontrada")
    return items


# ------------------------------------------------------------------
# PEDIDOS
# ------------------------------------------------------------------

@router.post("/orders", response_model=Order, status_code=201, tags=["Pedidos"])
def create_order(order_data: OrderCreate):
    """Cria um novo pedido calculando o total automaticamente."""
    total = 0.0

    for order_item in order_data.items:
        menu_item = next((m for m in MENU if m.id == order_item.item_id), None)
        if not menu_item:
            raise HTTPException(
                status_code=404,
                detail=f"Item com id '{order_item.item_id}' não encontrado no cardápio"
            )
        total += menu_item.price * order_item.quantity

    order = Order(
        id=str(uuid.uuid4())[:8].upper(),
        customer_name=order_data.customer_name,
        address=order_data.address,
        items=order_data.items,
        total=round(total, 2),
        status="Recebido",
        created_at=datetime.now().strftime("%d/%m/%Y %H:%M"),
    )
    ORDERS.append(order)
    return order


@router.get("/orders", response_model=List[Order], tags=["Pedidos"])
def get_orders():
    """Lista todos os pedidos registrados."""
    return ORDERS


@router.get("/orders/{order_id}", response_model=Order, tags=["Pedidos"])
def get_order(order_id: str):
    """Busca um pedido específico pelo ID."""
    order = next((o for o in ORDERS if o.id == order_id.upper()), None)
    if not order:
        raise HTTPException(status_code=404, detail="Pedido não encontrado")
    return order


@router.patch("/orders/{order_id}/status", tags=["Pedidos"])
def update_order_status(order_id: str, status: str):
    """Atualiza o status de um pedido."""
    if status not in VALID_STATUSES:
        raise HTTPException(
            status_code=400,
            detail=f"Status inválido. Valores aceitos: {VALID_STATUSES}"
        )
    order = next((o for o in ORDERS if o.id == order_id.upper()), None)
    if not order:
        raise HTTPException(status_code=404, detail="Pedido não encontrado")

    order.status = status
    return {"message": "Status atualizado com sucesso", "order_id": order.id, "new_status": status}
