function delayedLog(text, ms) {
    setTimeout(() => {
        console.log(text);
    }, ms);
}

delayedLog('Привіт через 2 секунди', 2000);
delayedLog('А це через 5 секунд', 5000);