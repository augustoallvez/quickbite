from pydantic import BaseModel
from typing import List


class Item(BaseModel):
    id: str
    name: str
    description: str
    price: float
    category: str
    image_emoji: str


class OrderItem(BaseModel):
    item_id: str
    quantity: int


class OrderCreate(BaseModel):
    customer_name: str
    address: str
    items: List[OrderItem]


class Order(BaseModel):
    id: str
    customer_name: str
    address: str
    items: List[OrderItem]
    total: float
    status: str
    created_at: str
