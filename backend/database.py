from models import Item, Order
from typing import List

# ---------------------------------------------------------------------------
# Cardápio — dados fixos que simulam um banco de dados
# ---------------------------------------------------------------------------
MENU: List[Item] = [
    Item(id="1",  name="X-Burguer Clássico",  description="Pão brioche, blend 180g, queijo cheddar, alface, tomate",         price=28.90, category="Burgers",          image_emoji="🍔"),
    Item(id="2",  name="X-Bacon Duplo",        description="Dois blends 150g, bacon crocante, molho especial da casa",          price=36.90, category="Burgers",          image_emoji="🥓"),
    Item(id="3",  name="Pizza Margherita",      description="Molho de tomate, mussarela fresca, manjericão, azeite",             price=45.00, category="Pizzas",           image_emoji="🍕"),
    Item(id="4",  name="Pizza Calabresa",       description="Molho, mussarela, calabresa fatiada, cebola roxa",                  price=47.00, category="Pizzas",           image_emoji="🍕"),
    Item(id="5",  name="Frango Grelhado",       description="Peito de frango, arroz, feijão, salada e farofa",                   price=32.00, category="Pratos",           image_emoji="🍗"),
    Item(id="6",  name="Batata Frita G",        description="Porção grande de batatas fritas crocantes com molho",               price=18.00, category="Acompanhamentos",  image_emoji="🍟"),
    Item(id="7",  name="Refrigerante Lata",     description="Coca-Cola, Guaraná ou Sprite 350ml gelado",                         price=7.00,  category="Bebidas",          image_emoji="🥤"),
    Item(id="8",  name="Suco Natural",          description="Laranja, limão ou maracujá 400ml",                                  price=12.00, category="Bebidas",          image_emoji="🍊"),
    Item(id="9",  name="Sorvete 2 Bolas",       description="Escolha 2 sabores: chocolate, baunilha ou morango",                 price=14.00, category="Sobremesas",       image_emoji="🍦"),
]

# ---------------------------------------------------------------------------
# Pedidos — lista em memória (reinicia com o servidor)
# ---------------------------------------------------------------------------
ORDERS: List[Order] = []

VALID_STATUSES = ["Recebido", "Em preparo", "Saiu para entrega", "Entregue"]
