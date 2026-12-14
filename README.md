# ATM Transaction Simulator

This project includes a Python console program and a browser-based ATM simulator. Both start with a demo balance of **₹10,000.00** and support withdrawals, deposits, and balance checks. Invalid amounts and withdrawals above the current balance are handled.

## Run the Python program

1. Install Python 3 if it is not already installed.
2. Open a terminal in this folder.
3. Run:

   ```sh
   python atm_simulator.py
   ```
   
## Live link- https://sd09-dash.github.io/atm_simulator/


The console menu keeps running in a `while` loop until you choose Exit. It uses nested `if`/`else` checks to validate transactions and `break` to end the menu loop.

## Open the website

Open `index.html` in a current web browser on your PC. The website is static and runs locally; it does not need installation, a web server, or an internet connection. Keep `style.css` and `app.js` in the same folder as `index.html`.

The website first shows three service choices: Check balance, Deposit, and Withdraw. Choosing one opens its own screen. Deposit and Withdraw show an amount form; completing a transaction displays a receipt-style confirmation. Use the back or cancel button to return to the service menu.

The website balance is kept for the current browser page session. Refreshing the page starts a new demo with the original balance. No real bank account or money is involved.

