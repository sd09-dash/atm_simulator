(() => {
  const STARTING_BALANCE_PAISE = 1_000_000;
  const MAX_BALANCE_PAISE = Number.MAX_SAFE_INTEGER;
  let balancePaise = STARTING_BALANCE_PAISE;
  let transactionNumber = 1;

  const screenCopy = {
    menu: {
      kicker: 'WELCOME',
      title: 'Select a service',
      subtitle: 'Choose one of the options below to continue.',
    },
    balance: {
      kicker: 'ACCOUNT SERVICES',
      title: 'Balance inquiry',
      subtitle: 'Your account balance is shown below.',
    },
    deposit: {
      kicker: 'ACCOUNT SERVICES',
      title: 'Deposit',
      subtitle: 'Enter the amount you would like to add to your account.',
    },
    withdraw: {
      kicker: 'ACCOUNT SERVICES',
      title: 'Withdraw cash',
      subtitle: 'Enter the amount you would like to withdraw.',
    },
    result: {
      kicker: 'TRANSACTION COMPLETE',
      title: 'Transaction successful',
      subtitle: 'Please review your transaction details.',
    },
  };

  const screenTitle = document.querySelector('#screen-title');
  const screenKicker = document.querySelector('#screen-kicker');
  const screenSubtitle = document.querySelector('#screen-subtitle');
  const panes = [...document.querySelectorAll('.screen-pane')];
  const depositInput = document.querySelector('#deposit-amount');
  const withdrawInput = document.querySelector('#withdraw-amount');

  const formatMoney = (paise) => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(paise / 100);

  const showScreen = (name) => {
    panes.forEach((pane) => {
      pane.hidden = pane.id !== `${name}-screen`;
    });
    const copy = screenCopy[name];
    screenKicker.textContent = copy.kicker;
    screenTitle.textContent = copy.title;
    screenSubtitle.textContent = copy.subtitle;
    screenTitle.focus();
  };

  const readAmountPaise = (input) => {
    const raw = input.value.trim();
    if (!/^\d+(\.\d{1,2})?$/.test(raw)) return null;
    const [rupees, paise = ''] = raw.split('.');
    const amount = Number(rupees) * 100 + Number(paise.padEnd(2, '0'));
    return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
  };

  const showFormError = (formName, message, input) => {
    const messageElement = document.querySelector(`#${formName}-message`);
    messageElement.textContent = message;
    messageElement.classList.add('visible');
    input.focus();
  };

  const clearFormMessage = (formName) => {
    const messageElement = document.querySelector(`#${formName}-message`);
    messageElement.textContent = '';
    messageElement.classList.remove('visible');
  };

  const showBalance = () => {
    document.querySelector('#balance-value').textContent = formatMoney(balancePaise);
    showScreen('balance');
  };

  const showTransactionResult = (type, amount) => {
    const isDeposit = type === 'deposit';
    if (isDeposit) {
      balancePaise += amount;
    } else {
      balancePaise -= amount;
    }

    document.querySelector('#result-type').textContent = isDeposit ? 'Cash deposit' : 'Cash withdrawal';
    document.querySelector('#result-amount').textContent = formatMoney(amount);
    document.querySelector('#result-balance').textContent = formatMoney(balancePaise);
    document.querySelector('#result-reference').textContent = `ATM-${String(transactionNumber).padStart(6, '0')}`;
    document.querySelector('#result-message').textContent = isDeposit
      ? 'Your deposit has been accepted. Transaction complete.'
      : 'Please collect your cash. Transaction complete.';
    transactionNumber += 1;
    showScreen('result');
  };

  const handleTransaction = (type) => {
    const formName = type;
    const input = document.querySelector(`#${type}-amount`);
    const amount = readAmountPaise(input);
    clearFormMessage(formName);

    if (amount === null) {
      showFormError(formName, 'Enter a positive amount with up to two decimal places.', input);
      return;
    }

    if (type === 'withdraw' && amount > balancePaise) {
      showFormError(formName, `Insufficient funds. Your balance is ${formatMoney(balancePaise)}.`, input);
      return;
    }

    if (type === 'deposit' && amount > MAX_BALANCE_PAISE - balancePaise) {
      showFormError(formName, 'That deposit is too large to process.', input);
      return;
    }

    showTransactionResult(type, amount);
  };

  document.querySelectorAll('[data-open-screen]').forEach((button) => {
    button.addEventListener('click', () => {
      const screen = button.dataset.openScreen;
      if (screen === 'balance') {
        showBalance();
      } else {
        const input = document.querySelector(`#${screen}-amount`);
        input.value = '';
        clearFormMessage(screen);
        showScreen(screen);
        input.focus();
      }
    });
  });

  document.querySelector('#deposit-form').addEventListener('submit', (event) => {
    event.preventDefault();
    handleTransaction('deposit');
  });

  document.querySelector('#withdraw-form').addEventListener('submit', (event) => {
    event.preventDefault();
    handleTransaction('withdraw');
  });

  document.querySelectorAll('[data-fill]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.querySelector(`#${button.dataset.fill}`);
      input.value = button.dataset.amount;
      clearFormMessage(button.dataset.fill.replace('-amount', ''));
      input.focus();
    });
  });

  document.querySelectorAll('[data-back-to-menu]').forEach((button) => {
    button.addEventListener('click', () => {
      depositInput.value = '';
      withdrawInput.value = '';
      clearFormMessage('deposit');
      clearFormMessage('withdraw');
      showScreen('menu');
    });
  });
})();