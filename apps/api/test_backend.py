import asyncio
import sys
import os

sys.path.insert(0, os.path.abspath("apps/api"))

from src.main import app
from src.core.database import engine, Base, AsyncSessionLocal
from src.routers.seed import seed_database

async def run_test():
    print(f"Initializing {app.title} v{app.version}...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Database tables created successfully!")
    
    async with AsyncSessionLocal() as session:
        res = await seed_database(session)
        print("Seed result:", res)

if __name__ == "__main__":
    asyncio.run(run_test())
