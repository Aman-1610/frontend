from pydantic import BaseModel

class TransactionBase(BaseModel):
    amount: float
    merchant: str
    category: str
    distance_from_home: float
    hour_of_day: int

class TransactionCreate(TransactionBase):
    pass

class TransactionResponse(TransactionBase):
    id: int
    is_fraud: bool
    risk_score: float

    class Config:
        orm_mode = True
