# ==========================================
# Rule-Based AI Chatbot
# DecodeLabs AI Internship - Project 1
# ==========================================

from datetime import datetime

print("=" * 55)
print("🤖 Welcome to the Rule-Based AI Chatbot")
print("Type 'help' to see available commands.")
print("Type 'bye', 'exit', or 'quit' to end the chat.")
print("=" * 55)

while True:
    # Take input from the user
    user = input("\nYou: ").strip().lower()

    # Remove common punctuation
    user = user.replace("!", "").replace("?", "").replace(".", "").replace(",", "")

    # Greetings
    if user in ["hi", "hello", "hey"]:
        print("Bot: Hello! Welcome. How can I help you today? 😊")

    elif user == "good morning":
        print("Bot: Good Morning! Have a wonderful day. ☀️")

    elif user == "good afternoon":
        print("Bot: Good Afternoon! Hope you're doing well.")

    elif user == "good evening":
        print("Bot: Good Evening! 😊")

    elif user == "good night":
        print("Bot: Good Night! Sweet dreams. 🌙")

    # Basic conversation
    elif user == "how are you":
        print("Bot: I'm doing great! Thanks for asking.")

    elif user == "who are you":
        print("Bot: I am RuleBot, a simple Rule-Based AI Chatbot.")

    elif user == "what is your name":
        print("Bot: My name is RuleBot.")

    elif user == "who created you":
        print("Bot: I was created using Python for the DecodeLabs AI Internship.")

    # AI Questions
    elif user == "what is ai":
        print("Bot: AI stands for Artificial Intelligence. It enables machines to perform tasks that normally require human intelligence.")

    elif user == "what is machine learning":
        print("Bot: Machine Learning is a branch of AI where computers learn from data without being explicitly programmed.")

    elif user == "what is deep learning":
        print("Bot: Deep Learning is a subset of Machine Learning that uses neural networks with many layers.")

    elif user == "what is python":
        print("Bot: Python is an easy, powerful, and popular programming language used in AI, web development, and data science.")

    # Utilities
    elif user == "time":
        print("Bot: Current Time:", datetime.now().strftime("%I:%M:%S %p"))

    elif user == "date":
        print("Bot: Today's Date:", datetime.now().strftime("%d-%m-%Y"))

    # Polite responses
    elif user in ["thank you", "thanks"]:
        print("Bot: You're welcome! Happy to help. 😊")

    elif user == "help":
        print("""
========== AVAILABLE COMMANDS ==========
Greetings:
- hello
- hi
- hey
- good morning
- good afternoon
- good evening
- good night

General:
- how are you
- who are you
- what is your name
- who created you

AI Questions:
- what is ai
- what is machine learning
- what is deep learning
- what is python

Utilities:
- date
- time

Others:
- thank you
- bye
- exit
- quit
========================================
""")

    # Exit
    elif user in ["bye", "exit", "quit"]:
        print("Bot: Goodbye! Have a wonderful day. 👋")
        break

    # Default response
    else:
        print("Bot: Sorry, I don't understand that.")
        print("Bot: Type 'help' to see the available commands.")