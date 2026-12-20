
from database import create_db_connection

connection = create_db_connection()

if connection:
    print("PASSPro database test successful!")
    connection.close()
    print("Database connection closed.")
else:
    print("Database connection failed.")
