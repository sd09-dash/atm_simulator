"""A simple console ATM transaction simulator."""

from decimal import Decimal, InvalidOperation


STARTING_BALANCE = Decimal("10000.00")
CURRENCY = "₹"


def format_money(amount: Decimal) -> str:
    return f"{CURRENCY}{amount:,.2f}"


def read_amount() -> Decimal | None:
    """Read a positive amount with at most two decimal places."""
    raw_amount = input("Enter amount: ").strip()

    try:
        amount = Decimal(raw_amount)
    except InvalidOperation:
        return None

    if not amount.is_finite() or amount <= 0 or amount > Decimal("999999999999.99"):
        return None

    if amount != amount.quantize(Decimal("0.01")):
        return None

    return amount


def main() -> None:
    balance = STARTING_BALANCE

    print("Welcome to the ATM Transaction Simulator")

    # Keep showing the menu until the user chooses Exit.
    while True:
        print("\n========== ATM MENU ==========")
        print("1. Withdraw money")
        print("2. Deposit money")
        print("3. Check balance")
        print("4. Exit")
        choice = input("Choose an option (1-4): ").strip()

        # Nested if-else checks validate amounts and protect the balance.
        if choice == "1":
            amount = read_amount()
            if amount is None:
                print("Invalid amount. Enter a positive number with up to 2 decimal places.")
            else:
                if amount > balance:
                    print("Insufficient funds. Your balance is", format_money(balance))
                else:
                    balance -= amount
                    print("Please collect your cash.")
                    print("New balance:", format_money(balance))
        elif choice == "2":
            amount = read_amount()
            if amount is None:
                print("Invalid amount. Enter a positive number with up to 2 decimal places.")
            else:
                if amount > Decimal("999999999999.99") - balance:
                    print("That deposit is too large to process.")
                else:
                    balance += amount
                    print("Deposit successful.")
                    print("New balance:", format_money(balance))
        elif choice == "3":
            print("Your current balance is", format_money(balance))
        elif choice == "4":
            print("Thank you for using the ATM. Goodbye!")
            break
        else:
            print("Invalid menu option. Please choose a number from 1 to 4.")


if __name__ == "__main__":
    main()
