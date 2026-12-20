
import os
from pathlib import Path

import mysql.connector
from dotenv import load_dotenv

# Load environment variables from backend/.env
env_path = Path(__file__).with_name(".env")
load_dotenv(env_path)


def create_db_connection():

    try:
        connection = mysql.connector.connect(
            host=os.getenv("DB_HOST"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD"),
            database=os.getenv("DB_NAME"),
            port=int(os.getenv("DB_PORT", "3306"))
        )

        if connection.is_connected():
            print("MySQL database connected successfully!")

        return connection

    except mysql.connector.Error as error:
        print("MySQL connection error:", error)
        return None
