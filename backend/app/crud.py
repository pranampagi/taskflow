from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models import Item
from app.schemas import ItemCreate, ItemUpdate


def get_items(db: Session, skip: int = 0, limit: int = 100) -> list[Item]:
    stmt = select(Item).offset(skip).limit(limit).order_by(Item.created_at.desc())
    return list(db.scalars(stmt).all())


def get_item(db: Session, item_id: int) -> Item | None:
    return db.get(Item, item_id)


def create_item(db: Session, data: ItemCreate) -> Item:
    item = Item(**data.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def update_item(db: Session, db_item: Item, data: ItemUpdate) -> Item:
    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_item, field, value)
    db.commit()
    db.refresh(db_item)
    return db_item


def delete_item(db: Session, db_item: Item) -> None:
    db.delete(db_item)
    db.commit()
